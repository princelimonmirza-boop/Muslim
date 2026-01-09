
export type TabType = 'quran' | 'nofap' | 'news' | 'notes' | 'calc';

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  color: string;
  fontSize: number;
  createdAt: number;
}

export interface NoFapEntry {
  id: string;
  date: string;
  status: 'success' | 'relapse';
  note?: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  source: string;
  category: string;
  publishedAt: string;
}
