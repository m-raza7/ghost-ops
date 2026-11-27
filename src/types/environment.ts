export type WeatherEffect = "none" | "fog" | "rain" | "snow" | "sand";

export interface Environment {
  id: string;
  name: string;
  description: string;
  background: string;
  accent: string;
  overlay: number;
  effect: WeatherEffect;
}
