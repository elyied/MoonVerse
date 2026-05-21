export enum DominantMood {
  REFLECTIVE = "Reflective",
  ENERGISED = "Energised",
  FOCUSED = "Focused",
  JOYFUL = "Joyful",
  ANXIOUS = "Anxious",
  SAD = "Sad",
  PEACEFUL = "Peaceful"
}

export interface MoodLog {
  id: string;
  date: string; // YYYY-MM-DD
  joy: number; // 0-100
  energy: number; // 0-100
  focus: number; // 0-100
  social: number; // 0-100
  dominantMood: DominantMood;
  journal: string;
  weatherEmoji: string;
  stardustAwarded: number;
}

export interface PlanetSkin {
  id: string;
  name: string;
  price: number;
  unlocked: boolean;
  gradient: string; // Tailwind class description
  particleColor: string;
  texturePattern: string;
  glowColor: string;
}

export interface GalacticNeighbor {
  id: string;
  name: string;
  dominantMood: DominantMood;
  avatarEmoji: string;
  planetSkin: string; // gradient classes
  weatherDesc: string;
  joy: number;
  energy: number;
  focus: number;
  social: number;
}

export interface CitySentiment {
  cityName: string;
  dominantMood: DominantMood;
  percentage: number;
  weatherEmoji: string;
  pulseColor: string;
  latitude: number;
  longitude: number;
}

export interface AIInsights {
  insight: string;
  tuesdayStat: string;
  periodStat: string;
}

export interface SynthParameters {
  title: string;
  description: string;
  oscillatorType: OscillatorType;
  baseFrequency: number;
  modulatorType: OscillatorType;
  modulatorFrequency: number;
  filterCutoff: number;
  filterQ: number;
  playbackDuration: number;
}
