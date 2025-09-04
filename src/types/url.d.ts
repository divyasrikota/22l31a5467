export interface ClickLog {
  timestamp: Date;
  referrer?: string;
  location?: string;
}

export interface ShortUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  createdAt: Date;
  expiry: Date;
  clicks: ClickLog[];
}