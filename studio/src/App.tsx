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
        </nav>

        <Link to="/studio" className="nav-cta">
          START CODING <ArrowUpRight size={17} />
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <footer>
        <img src="/glyph-logo-light.png" alt="GLYPH" className="footer-logo" />
        <span>HUMAN FIRST. COMPUTER SECOND.</span>
        <span>INDEPENDENT LANGUAGE PROJECT</span>
      </footer>
    </BrowserRouter>
  );
}


