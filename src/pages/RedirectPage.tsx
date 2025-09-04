import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ShortUrl } from "../types/url";
import { Logger } from "../components/Logger";

interface RedirectPageProps {
  urls: ShortUrl[];
  setUrls: React.Dispatch<React.SetStateAction<ShortUrl[]>>;
}

const RedirectPage: React.FC<RedirectPageProps> = ({ urls, setUrls }) => {
  const { code } = useParams<{ code: string }>();

  useEffect(() => {
    const urlObj = urls.find((u) => u.shortCode === code);
    if (!urlObj) {
      Logger.error(`Shortcode ${code} not found`);
      alert("Link not found or expired");
      return;
    }

    if (new Date() > urlObj.expiry) {
      Logger.error(`Shortcode ${code} expired`);
      alert("This link has expired");
      return;
    }

    const click = { timestamp: new Date(), referrer: document.referrer };
    setUrls((prev) =>
      prev.map((u) =>
        u.shortCode === code ? { ...u, clicks: [...u.clicks, click] } : u
      )
    );

    Logger.info(`Redirecting ${code} to ${urlObj.originalUrl}`);
    window.location.href = urlObj.originalUrl;
  }, [code, urls, setUrls]);

  return <p>Redirecting...</p>;
};

export default RedirectPage;