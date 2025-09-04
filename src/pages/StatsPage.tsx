// src/pages/StatsPage.tsx
import React from "react";
import { ShortUrl } from "../types/url";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

interface StatsPageProps {
  urls: ShortUrl[];
}

const StatsPage: React.FC<StatsPageProps> = ({ urls }) => {
  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom align="center">
          📊 URL Statistics
        </Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short Code</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Expiry</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.shortCode}</TableCell>
                <TableCell>{u.originalUrl}</TableCell>
                <TableCell>{u.clicks.length}</TableCell>
                <TableCell>{u.expiry.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
};

export default StatsPage;
