import React from "react";
import { Link } from "react-router-dom";

const marqueeItems = [
  "Social Media UGC", "Content Writing", "App Testing", "Campus Ambassador",
  "Product Reviews", "Graphic Design", "Online Surveys", "Reels Creation",
  "Brand Research", "Meme Marketing", "Social Media UGC", "Content Writing",
  "App Testing", "Campus Ambassador", "Product Reviews", "Graphic Design",
  "Online Surveys", "Reels Creation", "Brand Research", "Meme Marketing",
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-home" aria-label="Hero">
        <div className="container">
          <div className="hero-home-inner">
            <div className="animate-fade-up">
              <div className="hero-home-label">
                <div className="shark-badge">⚡ Featured on Shark Tank India</div>
              </div>
              <h1>
                Smart <em style={{color:"var(--lime)"}}>Teens</em> work with<br />
                Smart <em style={{color:"var(--coral)"}}>Companies</em>
              </h1>
              <p>
                Funngro is India's leading teenlancer platform — where motivated teens aged 14–25 work on real digital projects for brands, earn their first income, and build skills that actually matter.
              </p>
              <div className="hero-cta-row">
                <Link to="/teen" className="btn btn-lime btn-lg">I'm a Teen →</Link>
                <Link to="/company" className="btn btn-ghost btn-lg">I Hire Talent →</Link>
              </div>
            </div>
            <div className="hero-cards-col animate-fade-up delay-2">
              <Link to="/teen" className="audience-card teen" aria-label="Go to Teen page">
                <div className="audience-card-header">
                  <div>
                    <div className="badge badge-lime" style={{marginBottom:"0.5rem"}}>For Students</div>
                    <h3>Earn as a Teenlancer</h3>
                  </div>
                  <span className="card-arrow">→</span>
                </div>
                <p>Work on brand projects from your phone. Get paid directly to your UPI. No experience needed.</p>
                <div style={{marginTop:"1rem",display:"flex",gap:"0.5rem",flexWrap:"wrap"}}>
                  <span className="badge badge-lime">₹50–₹1,000/project</span>
                  <span className="badge badge-lime">14–25 yrs</span>
                </div>
              </Link>
              <Link to="/company" className="audience-card company" aria-label="Go to Company page">
                <div className="audience-card-header">
                  <div>
                    <div className="badge badge-coral" style={{marginBottom:"0.5rem"}}>For Brands</div>
                    <h3>Hire Teen Talent</h3>
                  </div>
                  <span className="card-arrow">→</span>
                </div>
                <p>Access a network of motivated, digitally-native teens for content, UGC, testing and research.</p>
                <div style={{marginTop:"1rem",display:"flex",gap:"0.5rem",flexWrap:"wrap"}}>
                  <span className="badge badge-coral">Fast delivery</span>
                  <span className="badge badge-coral">Cost-effective</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span className="marquee-item" key={i}>
              {item}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      {/* Why Funngro */}
      <section className="section" aria-label="Why Funngro">
        <div className="container">
          <div className="eyebrow">Why Funngro</div>
          <h2>The bridge between young talent<br />and growing brands</h2>
          <div className="home-features">
            <div className="feature-card animate-fade-up">
              <div className="feature-icon">🎯</div>
              <h3>Real projects. Real brands.</h3>
              <p>Every project on Funngro comes from verified companies who need creative, cost-effective digital execution from India's youth.</p>
            </div>
            <div className="feature-card animate-fade-up delay-1">
              <div className="feature-icon">💸</div>
              <h3>First income for teens</h3>
              <p>Teens aged 14–25 can earn ₹50 to ₹1,000+ per project, building financial independence and real-world experience.</p>
            </div>
            <div className="feature-card animate-fade-up delay-2">
              <div className="feature-icon">🚀</div>
              <h3>45L+ users trust us</h3>
              <p>Featured on Shark Tank India and trusted by lakhs of teens and hundreds of companies across the country.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="stats-strip">
        <div className="container">
          <div className="stats-inner">
            <div className="stat-item">
              <div className="stat-num">45L+</div>
              <p>Teens on the platform</p>
            </div>
            <div className="stat-item coral">
              <div className="stat-num" style={{color:"var(--coral)"}}>1000+</div>
              <p>Brand campaigns completed</p>
            </div>
            <div className="stat-item">
              <div className="stat-num">6+</div>
              <p>Project categories</p>
            </div>
            <div className="stat-item coral">
              <div className="stat-num" style={{color:"var(--coral)"}}>4.2★</div>
              <p>Average app store rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Split */}
      <section className="section" aria-label="Get started">
        <div className="container">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"}}>
            <div className="cta-section" style={{borderRadius:"var(--r-xl)",padding:"3rem 2.5rem",background:"linear-gradient(135deg, rgba(198,241,53,0.08), var(--surface))",border:"1px solid rgba(198,241,53,0.2)"}}>
              <div className="eyebrow">Teens &amp; Students</div>
              <h2 style={{fontSize:"1.8rem",marginBottom:"0.75rem"}}>Ready to earn your first income?</h2>
              <p style={{color:"var(--text-2)",marginBottom:"1.5rem",fontSize:"0.9rem"}}>Download the Funngro app and start working on real brand projects from your phone today.</p>
              <Link to="/teen" className="btn btn-lime">Explore Teen Page →</Link>
            </div>
            <div className="cta-section" style={{borderRadius:"var(--r-xl)",padding:"3rem 2.5rem",background:"linear-gradient(135deg, rgba(255,91,59,0.08), var(--surface))",border:"1px solid rgba(255,91,59,0.2)"}}>
              <div className="eyebrow coral">Companies &amp; Brands</div>
              <h2 style={{fontSize:"1.8rem",marginBottom:"0.75rem"}}>Need smart youth talent?</h2>
              <p style={{color:"var(--text-2)",marginBottom:"1.5rem",fontSize:"0.9rem"}}>Hire verified teenlancers for content, UGC, testing and campus marketing campaigns.</p>
              <Link to="/company" className="btn btn-coral">Explore Company Page →</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
