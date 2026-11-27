import type { Environment } from "../types/environment";

export const environments: Environment[] = [
  {
    id: "snow",
    name: "Arctic Operations",
    description: "Cold-weather tactical training environment",
    background:
      "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=2200&q=85",
    accent: "#86d5ed",
    overlay: 0.48,
    effect: "snow",
  },
  {
    id: "desert",
    name: "Desert Operations",
    description: "Arid terrain and sandstorm environment",
    background:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=2200&q=85",
    accent: "#d8a45e",
    overlay: 0.48,
    effect: "sand",
  },
  {
    id: "forest",
    name: "Forest Operations",
    description: "Woodland reconnaissance environment",
    background:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85",
    accent: "#79c58c",
    overlay: 0.55,
    effect: "fog",
  },
  {
    id: "jungle",
    name: "Jungle Operations",
    description: "Tropical rainforest environment",
    background:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2200&q=85",
    accent: "#65d49a",
    overlay: 0.52,
    effect: "rain",
  },
  {
    id: "rain",
    name: "Storm Operations",
    description: "Heavy rainfall and low-visibility environment",
    background:
      "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=2200&q=85",
    accent: "#91b9dc",
    overlay: 0.58,
    effect: "rain",
  },
];
