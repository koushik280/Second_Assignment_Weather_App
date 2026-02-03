import type { WeatherApiResponse } from "../typescript/interface/weather.interface";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function fetchWeatherBycity(
  city: string,
  unit: "metric" | "imperial",
): Promise<WeatherApiResponse> {
  const url = `${BASE_URL}?q=${city}&units=${unit}&appid=${API_KEY}`;
  const response = await fetch(url);

  // city not found / unauthorized / server error
  if (!response.ok) {
    const errorData = await response.json();

    throw new Error(errorData.message || "Failed to fetch Weather Data");
  }

  const data: WeatherApiResponse = await response.json();
  return data;
}
