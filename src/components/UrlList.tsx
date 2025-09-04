import React from "react";
import { ShortUrl } from "../types/url";
import { Card, CardContent, Typography, Stack } from "@mui/material";

interface UrlListProps {
  urls: ShortUrl[];
}

const UrlList: React.FC<UrlListProps> = ({ urls }) => {
  return (
    <Stack spacing={2} mt={3}>
      {urls.map((u) => (
        <Card key={u.id}>
          <CardContent>
            <Typography variant="h6">
              Short: http://localhost:5173/{u.shortCode}
            </Typography>
            <Typography variant="body2">Original: {u.originalUrl}</Typography>
            <Typography variant="body2">
              Expires: {u.expiry.toLocaleString()}
            </Typography>
            <Typography variant="body2">Clicks: {u.clicks.length}</Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
};

export default UrlList;