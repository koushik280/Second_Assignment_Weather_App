import { useEffect, useState } from "react";
import SearchBar from "../SearchBar/SearchBar";
import { fetchWeatherBycity } from "../../services/weatherService";
import type { WeatherApiResponse } from "../../typescript/interface/weather.interface";

import { Cloud, Sun, CloudRain, CloudFog, Wind, Droplet } from "lucide-react";

/* ======================================================
   WEATHER CARD CONTAINER COMPONENT
   ------------------------------------------------------
   Responsibilities:
   - Hold state
   - Trigger API calls
   - Handle loading + error
   - Render UI conditionally
====================================================== */

export default function WeatherCard() {
  /* -----------------------------
     INPUT STATE (CONTROLLED)
  ------------------------------ */
  const [city, setCity] = useState("");

  /* -----------------------------
     LAST SEARCHED CITY
     (used by useEffect to fetch)
  ------------------------------ */
  const [searchCity, setSearchCity] = useState("");

  /* -----------------------------
     API RESPONSE STATE
  ------------------------------ */
  const [weather, setWeather] = useState<WeatherApiResponse | null>(null);

  /* -----------------------------
     UI STATES
  ------------------------------ */
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* -----------------------------
     Add unit state in WeatherCard
  ------------------------------ */

  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  /* ======================================================
     HANDLE SEARCH BUTTON / ENTER KEY
     ------------------------------------------------------
     Only triggers API when a NEW city is searched.
  ====================================================== */
  function handleSearch() {
    const trimmed = city.trim();

    if (!trimmed) return;

    // If same city as before → do nothing (no loading)
    if (trimmed === searchCity) return;

    setSearchCity(trimmed);
  }

  /* ======================================================
   DEFAULT CITY ON FIRST LOAD
   ------------------------------------------------------
   Runs only once when component mounts.
====================================================== */
  useEffect(() => {
    setCity("Delhi"); // show in input box
    setSearchCity("Delhi"); // triggers API fetch
  }, []);

  /* ======================================================
     FETCH WEATHER WHEN searchCity CHANGES
  ====================================================== */
  useEffect(() => {
    if (!searchCity) {
      setWeather(null);
      setError(null);
      return;
    }

    async function loadWeather() {
      try {
        // Enter loading state
        setLoading(true);
        setError(null);
        setWeather(null);

        const data = await fetchWeatherBycity(searchCity, unit);

        setWeather(data);
      } catch (err) {
        setError((err as Error).message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [searchCity, unit]);

  /* ======================================================
     CLEAR UI WHEN INPUT IS CLEARED
  ====================================================== */
  useEffect(() => {
    if (city === "" && searchCity !== "") {
      setWeather(null);
      setError(null);
      setSearchCity("");
    }
  }, [city, searchCity]);

  /* ======================================================
     WEATHER ICON MAPPER
  ====================================================== */
  function renderWeatherIcon(condition: string) {
    switch (condition) {
      case "Clear":
        return (
          <div className="relative">
            <Sun size={64} />
          </div>
        );

      case "Clouds":
        return (
          <div className="relative">
            {/* Sun behind */}
            <Sun
              size={40}
              className="absolute -top-2 -left-4 text-yellow-300"
            />

            {/* Cloud front */}
            <Cloud size={64} />
          </div>
        );

      case "Rain":
        return (
          <div className="relative">
            {/* Sun behind */}
            <Sun
              size={38}
              className="absolute -top-2 -left-4 text-yellow-300"
            />

            {/* Cloud */}
            <Cloud size={64} />

            {/* Rain */}
            <CloudRain size={28} className="absolute -bottom-4 left-5" />
          </div>
        );

      case "Mist":
      case "Fog":
        return <CloudFog size={64} />;

      default:
        return <Cloud size={64} />;
    }
  }

  return (
    <div className="min-h-screen bg-violet-100 flex items-center justify-center">
      <div className="w-[300px] rounded-2xl bg-gradient-to-b from-indigo-600 to-purple-700 p-6 text-white shadow-xl">
        {/* ==================================================
            SEARCH BAR
            - Disabled while loading
            - Enter key handled inside component
        =================================================== */}
        <SearchBar
          value={city}
          onChange={setCity}
          onSearch={handleSearch}
          disabled={loading}
        />

        <div className="flex justify-center mb-3">
          <button
            onClick={() =>
              setUnit((prev) => (prev === "metric" ? "imperial" : "metric"))
            }
            className="rounded-full bg-white/20 px-4 py-1 text-sm backdrop-blur hover:bg-white/30"
          >
            {unit === "metric" ? "Switch to °F" : "Switch to °C"}
          </button>
        </div>

        {/* ==================================================
            LOADING SPINNER
        =================================================== */}
        {loading && (
          <div className="flex justify-center mt-6">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
          </div>
        )}

        {/* ==================================================
            ERROR MESSAGE
        =================================================== */}
        {error && <p className="text-center mt-6 text-red-200">{error}</p>}

        {/* ==================================================
            WEATHER DATA UI
        =================================================== */}
        {weather && !loading && !error && (
          <>
            {/* Icon */}
            <div className="flex justify-center mb-4 drop-shadow-[0_8px_12px_rgba(255,255,255,0.25)]">
              {renderWeatherIcon(weather.weather[0].main)}
            </div>

            {/* Temperature */}
            <h1 className="text-5xl font-semibold text-center">
              {Math.round(weather.main.temp)}°{unit === "metric" ? "C" : "F"}
            </h1>

            {/* City */}
            <p className="text-center text-lg mt-1">{weather.name}</p>

            {/* Stats */}
            <div className="flex justify-between mt-8 text-sm">
              <div className="flex items-center gap-2">
                <Droplet size={18} />
                <div>
                  <p>{weather.main.humidity}%</p>
                  <p className="opacity-80">Humidity</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Wind size={18} />
                <div>
                  <p>{weather.wind.speed} km/h</p>
                  <p className="opacity-80">Wind</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
