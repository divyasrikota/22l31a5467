import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatsPage from "./pages/StatsPage";
import RedirectPage from "./pages/RedirectPage";
import { ShortUrl } from "./types/url";
import { AppBar, Toolbar, Button } from "@mui/material";

const App: React.FC = () => {
  const [urls, setUrls] = useState<ShortUrl[]>([]);

  return (
    <Router>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/">Shortener</Button>
          <Button color="inherit" component={Link} to="/stats">Stats</Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path="/" element={<ShortenerPage urls={urls} setUrls={setUrls} />} />
        <Route path="/stats" element={<StatsPage urls={urls} />} />
        <Route path="/:code" element={<RedirectPage urls={urls} setUrls={setUrls} />} />
      </Routes>
    </Router>
  );
};

export default App;