export type ArticleCategory = "ORGANIK" | "ANORGANIK" | "B3";

export type Article = {
  id: string;
  title: string;
  category: ArticleCategory;
  summary: string;
  body: string;
  key_stat: string | null;
  source_note: string | null;
  image_url: string | null;
};

export type LocationType = "TPS" | "BANK_SAMPAH";

export type WasteLocation = {
  id: string;
  name: string;
  type: LocationType;
  address: string;
  lat: number;
  lng: number;
  opening_hours: string | null;
  accepted_waste: string[];
  contact: string | null;
  is_sample: boolean;
};

export type TutorialDifficulty = "MUDAH" | "SEDANG";

export type TutorialStep = {
  order: number;
  text: string;
  image_url: string;
};

export type Tutorial = {
  id: string;
  title: string;
  waste_type: string;
  difficulty: TutorialDifficulty;
  tools: string[];
  steps: TutorialStep[];
  tips: string | null;
  image_url?: string | null;
  source_note?: string | null;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};
