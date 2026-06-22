export type Schedule = ISchedule[]

export interface ISchedule {
  id: number;
  type: Type;
  data: Datum[];
  year: number;
  name: Name;
  alias: string;
  season: Type;
  poster: Poster;
  fresh_at: string;
  created_at: string;
  updated_at: string;
  is_ongoing: boolean;
  age_rating: Agerating;
  publish_day: Publishday;
  description: string;
  notification: null;
  episodes_total: number;
  external_player: null;
  is_in_production: boolean;
  is_blocked_by_geo: boolean;
  is_blocked_by_copyrights: boolean;
  added_in_users_favorites: number;
  average_duration_of_episode: number;
  added_in_planned_collection: number;
  added_in_watched_collection: number;
  added_in_watching_collection: number;
  added_in_postponed_collection: number;
  added_in_abandoned_collection: number;
  episodes: Episode[];
  genres: Genre[];
  latest_episode: Latestepisode;
}
export interface Datum {
  id: number;
  name: Name;
  poster: Poster;
}
export interface Episode {
  id: string;
  name: string;
  ordinal: number;
  ending: Ending;
  opening: Ending;
  preview: Poster;
  hls_480: string;
  hls_720: string;
  hls_1080: string;
  duration: number;
  rutube_id: string;
  youtube_id: string;
  updated_at: string;
  sort_order: number;
  release_id: number;
  name_english: string;
}
export interface Ending {
  start: number;
  stop: number;
}

export interface Latestepisode {
  id: string;
  name: null;
  ordinal: number;
  opening: Opening;
  ending: Opening;
  preview: Poster;
  hls_480: string;
  hls_720: string;
  hls_1080: string;
  duration: number;
  rutube_id: null;
  youtube_id: null;
  updated_at: string;
  sort_order: number;
  release_id: number;
  name_english: null;
}

export interface Opening {
  stop: number;
  start: number;
}

export interface Genre {
  id: number;
  name: string;
  image: Image;
  total_releases: number;
}

export interface Image {
  preview: string;
  thumbnail: string;
  optimized: Optimized2;
}

export interface Optimized2 {
  preview: string;
  thumbnail: string;
}

export interface Publishday {
  value: number;
  description: string;
}

export interface Agerating {
  value: string;
  label: string;
  is_adult: boolean;
  description: string;
}

export interface Poster {
  src: string;
  preview: string;
  thumbnail: string;
  optimized: Optimized;
}

export interface Optimized {
  src: string;
  preview: string;
  thumbnail: string;
}

export interface Name {
  main: string;
  english: string;
  alternative: null;
}

export interface Type {
  value: string;
  description: string;
}