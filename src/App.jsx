import React from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TeenPage from "./pages/TeenPage";
import CompanyPage from "./pages/CompanyPage";

function Header() {
  const location = useLocation();
  const isCompany = location.pathname === "/company";

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">
        <Link to="/" className="site-logo" aria-label="Funngro Home">
          Funngro<span>.</span>
        </Link>
        <nav className="nav-links" role="navigation" aria-label="Main navigation">
          <NavLink
            to="/teen"
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            For Teens
          </NavLink>
          <NavLink
            to="/company"
            className={({ isActive }) => `nav-link${isActive ? " active-coral" : ""}`}
          >
            For Companies
          </NavLink>
          <a
            href={isCompany ? "#contact" : "https://play.google.com/store/apps/details?id=com.wishbanc.funngro"}
            className={`btn nav-cta ${isCompany ? "btn-coral" : "btn-lime"}`}
            target={isCompany ? "_self" : "_blank"}
            rel={isCompany ? "" : "noreferrer"}
          >
            {isCompany ? "Get Started" : "Download App"}
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="site-logo">Funngro<span style={{color:"var(--lime)"}}>.</span></div>
            <p>India's leading teenlancer platform connecting motivated teens with smart companies for real digital projects and first income.</p>
            <div style={{marginTop:"1rem",display:"flex",gap:"0.75rem",flexWrap:"wrap"}}>
              <a href="https://www.instagram.com/funngro/" target="_blank" rel="noreferrer" className="badge badge-lime">📸 Instagram</a>
              <a href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro" target="_blank" rel="noreferrer" className="badge badge-lime">▶ Play Store</a>
              <a href="https://apps.apple.com/in/app/funngro/id1579361075" target="_blank" rel="noreferrer" className="badge badge-lime">🍎 App Store</a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/teen">For Teens</Link></li>
              <li><Link to="/company">For Companies</Link></li>
              <li><a href="https://www.funngro.com" target="_blank" rel="noreferrer">Official Site</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Teens</h4>
            <ul>
              <li><Link to="/teen#how-it-works">How it works</Link></li>
              <li><Link to="/teen#projects">Project categories</Link></li>
              <li><Link to="/teen#faq">FAQ</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Companies</h4>
            <ul>
              <li><Link to="/company#services">Services</Link></li>
              <li><Link to="/company#how-it-works">How it works</Link></li>
              <li><Link to="/company#contact">Contact us</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Funngro Revamp Concept. Not an official Funngro site.</span>
          <span>Inspired by <a href="https://www.funngro.com" target="_blank" rel="noreferrer" style={{color:"var(--lime)"}}>funngro.com</a></span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teen" element={<TeenPage />} />
        <Route path="/company" element={<CompanyPage />} />
      </Routes>
      <Footer />
    </>
  );
}
