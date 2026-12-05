import Playground from "./pages/Playground";
import Codex from "./pages/Codex";
import Academy from "./pages/Academy";
import Universe from "./pages/Universe";
import Creative from "./pages/Creative";
import { BrowserRouter, Routes, Route, NavLink, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Home from "./pages/Home";
import Studio from "./pages/Studio";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <Link to="/" className="wordmark"><img src="/glyph-logo.png" alt="GLYPH" className="brand-logo" /></Link>

        <nav>
          <NavLink to="/" end>HOME</NavLink>
          <NavLink to="/studio">STUDIO</NavLink>
        <NavLink to="/creative">CREATIVE LAB</NavLink><NavLink to="/universe">UNIVERSE</NavLink><NavLink to="/academy">ACADEMY</NavLink><NavLink to="/docs">DOCS</NavLink><NavLink to="/playground">PLAYGROUND</NavLink></nav>

        <Link to="/studio" className="nav-cta">
          START CODING <ArrowUpRight size={17} />
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="*" element={<Home />} />
      <Route path="/creative" element={<Creative />} /><Route path="/universe" element={<Universe />} /><Route path="/academy" element={<Academy />} /><Route path="/docs" element={<Codex />} /><Route path="/playground" element={<Playground />} /></Routes>

      <footer>
        <img src="/glyph-logo-light.png" alt="GLYPH" className="footer-logo" />
        <span>HUMAN FIRST. COMPUTER SECOND.</span>
        <span>INDEPENDENT LANGUAGE PROJECT</span>
      </footer>
    </BrowserRouter>
  );
}




