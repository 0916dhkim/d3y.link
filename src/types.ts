export interface ShortLink {
  id: number;
  slug: string;
  url: string;
  createDate: string;
  updateDate: string;
  clicks: number;
  lastClick: string | null;
}
