import { ShortUrl } from "../types/url";

export const generateShortCode = (length = 6): string => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const createShortUrl = (
  originalUrl: string,
  expiryMinutes: number = 30,
  customCode?: string
): ShortUrl => {
  const shortCode = customCode || generateShortCode();
  const now = new Date();

  return {
    id: shortCode,
    originalUrl,
    shortCode,
    createdAt: now,
    expiry: new Date(now.getTime() + expiryMinutes * 60000),
    clicks: []
  };
};