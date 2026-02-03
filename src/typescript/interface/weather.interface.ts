export interface WeatherCondition {
  main: string;
  description: string;
  icon: string;
}

export interface MainWeatherData {
  temp: number;
  humidity: number;
}

export interface WindData {
  speed: number;
}

export interface WeatherApiResponse {
  name: string;
  weather: WeatherCondition[];
  main: MainWeatherData;
  wind: WindData;
}
