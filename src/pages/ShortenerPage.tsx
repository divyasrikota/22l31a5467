// src/pages/ShortenerPage.tsx
import React from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";
import { ShortUrl } from "../types/url";
import { Container, Typography, Paper, Box } from "@mui/material";

interface ShortenerPageProps {
  urls: ShortUrl[];
  setUrls: React.Dispatch<React.SetStateAction<ShortUrl[]>>;
}

const ShortenerPage: React.FC<ShortenerPageProps> = ({ urls, setUrls }) => {
  const handleAdd = (url: ShortUrl) => {
    setUrls((prev) => [...prev, url]);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          🚀 URL Shortener
        </Typography>
        <Box sx={{ mt: 3 }}>
          <UrlForm onAdd={handleAdd} existingCodes={urls.map((u) => u.shortCode)} />
        </Box>
      </Paper>

      <Box sx={{ mt: 5 }}>
        <UrlList urls={urls} />
      </Box>
    </Container>
  );
};

export default ShortenerPage;
