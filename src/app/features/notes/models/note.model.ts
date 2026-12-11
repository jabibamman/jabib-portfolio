export interface NoteMeta {
  slug: string;
  locale: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  /** Site path of a 1200x627 share image, e.g. /notes/<slug>/og.jpg. Falls back to the site image. */
  image?: string;
  readingTime: number;
}
