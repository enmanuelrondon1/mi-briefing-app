// Tipos para NewsAPI
export interface NewsArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

// Tipos para Hábitos
export interface Habit {
  id?: string;
  name: string;
  icon?: string;
  completed?: boolean;
  streak?: number;
  description?: string;
  frequency?: number;
  created_at?: string;
  updated_at?: string;
}

// Tipos para Gratitud
export interface GratitudeEntry {
  id?: string;
  date?: string;
  gratitudes?: string[];
  reflection?: string;
  newsReflection?: string;
  entry?: string;
  created_at?: string;
}

// Tipos para configuración del usuario
export interface UserPreferences {
  newsCategories: string[];
  language: string;
  theme: 'light' | 'dark';
}