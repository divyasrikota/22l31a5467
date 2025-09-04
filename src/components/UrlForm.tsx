import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { Logger } from "./Logger";
import { validateUrl, createShortUrl } from "../utils/shortener";
import { ShortUrl } from "../types/url";

interface UrlFormProps {
  onAdd: (url: ShortUrl) => void;
  existingCodes: string[];
}

const UrlForm: React.FC<UrlFormProps> = ({ onAdd, existingCodes }) => {
  const [url, setUrl] = useState("");
  const [expiry, setExpiry] = useState(30);
  const [customCode, setCustomCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateUrl(url)) {
      Logger.error("Invalid URL entered");
      alert("Please enter a valid URL");
      return;
    }

    let code = customCode || undefined;
    if (code && existingCodes.includes(code)) {
      Logger.error("Custom shortcode already exists");
      alert("This shortcode is already taken");
      return;
    }

    let shortUrl = createShortUrl(url, expiry, code);
    while (existingCodes.includes(shortUrl.shortCode)) {
      shortUrl = createShortUrl(url, expiry);
    }

    Logger.info(`Created short URL for ${url} with code ${shortUrl.shortCode}`);
    onAdd(shortUrl);
    setUrl("");
    setExpiry(30);
    setCustomCode("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Original URL"
          variant="outlined"
          fullWidth
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <TextField
          label="Expiry (minutes)"
          type="number"
          value={expiry}
          onChange={(e) => setExpiry(Number(e.target.value))}
        />
        <TextField
          label="Custom Shortcode (optional)"
          value={customCode}
          onChange={(e) => setCustomCode(e.target.value)}
        />
        <Button type="submit" variant="contained">
          Shorten URL
        </Button>
      </Stack>
    </form>
  );
};

export default UrlForm;