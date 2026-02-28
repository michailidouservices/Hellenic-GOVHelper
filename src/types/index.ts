// --- Lawyer Directory Types ---

export type PracticeArea =
  | "astiko" | "poiniko" | "emporiko" | "dioikitiko"
  | "ergatiko" | "forologiko" | "oikogeneiako" | "klironomiko"
  | "akinita" | "metanasteytiko" | "naftiko" | "touristiko"
  | "technologia" | "syntagmatiko";

export const ALL_PRACTICE_AREAS: PracticeArea[] = [
  "astiko", "poiniko", "emporiko", "dioikitiko",
  "ergatiko", "forologiko", "oikogeneiako", "klironomiko",
  "akinita", "metanasteytiko", "naftiko", "touristiko",
  "technologia", "syntagmatiko",
];

export type LawyerLanguage =
  | "el" | "en" | "de" | "fr" | "it" | "bg"
  | "al" | "ro" | "ru" | "ar" | "zh" | "tr";

export const ALL_LAWYER_LANGUAGES: LawyerLanguage[] = [
  "el", "en", "de", "fr", "it", "bg",
  "al", "ro", "ru", "ar", "zh", "tr",
];

export interface BarAssociation {
  id: string;
  code: string;
  name_el: string;
  name_en: string;
  city_el: string;
  city_en: string;
  region_el?: string;
  region_en?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  member_search_url?: string;
  latitude?: number;
  longitude?: number;
  created_at: string;
}

export interface LawyerProfile {
  id: string;
  user_id: string;
  full_name: string;
  bar_association_id: string;
  bar_association_name?: string;
  registration_number?: string;
  practice_areas: string[];
  languages: string[];
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
  profile_text?: string;
  is_verified: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface LawyerProfileCreate {
  full_name: string;
  bar_association_id: string;
  registration_number?: string;
  practice_areas: string[];
  languages: string[];
  city?: string;
  phone?: string;
  email?: string;
  website?: string;
  profile_text?: string;
  is_published: boolean;
  gdpr_consent: boolean;
}

export interface LawyerSearchParams {
  query?: string;
  practice_area?: string;
  language?: string;
  city?: string;
  bar_association_id?: string;
  page?: number;
  page_size?: number;
}

export interface LawyerSearchResult {
  results: LawyerProfile[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}
