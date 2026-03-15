import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    icon: "📱",
    title: "Social Media & UGC",
    desc: "Create posts, reels, memes and user-generated content for brands that want authentic teen perspectives."
  },
  {
    icon: "✍️",
    title: "Content Creation",
    desc: "Write blogs, short articles, product descriptions and captions in the language Gen Z actually uses."
  },
  {
    icon: "🎮",
    title: "App & Game Testing",
    desc: "Test apps and games before launch, share detailed feedback and earn for being an early user."
  },
  {
    icon: "📊",
    title: "Surveys & Research",
    desc: "Participate in brand surveys, opinion polls and youth insight research studies from home."
  },
  {
    icon: "🎓",
    title: "Campus Ambassador",
    desc: "Represent brands at your school or college, run campaigns and earn as an official brand rep."
  },
  {
    icon: "🎨",
    title: "Basic Design Tasks",
    desc: "Create simple graphics, thumbnails, social templates and story creatives for growing brands."
  },
];

const benefits = [
  {
    icon: "💰",
    title: "First income & independence",
    desc: "Experience earning your own money early and learn to manage it — a skill schools rarely teach."
  },
  {
    icon: "📁",
    title: "Real portfolio & experience",
    desc: "Work with actual companies and build a portfolio that impresses colleges and future employers."
  },
  {
    icon: "📱",
    title: "100% remote & flexible",
    desc: "Do projects from your phone or laptop at your own pace — no commuting, no fixed hours."
  },
  {
    icon: "🧭",
    title: "Guided step-by-step tasks",
    desc: "Every project has clear instructions so you always know exactly what to do next."
  },
];

const faqs = [
  {
    q: "Is Funngro free to join for teens?",
    a: "Yes, downloading the app and creating your teenlancer profile is completely free. You only earn when you complete and get approved on projects — there's no joining fee or subscription."
  },
  {
    q: "How do I get paid?",
    a: "Once your submitted work is reviewed and approved by the company, the payment is released in the app. You can then withdraw it directly to your UPI ID or bank account."
  },
  {
    q: "Do I need advanced skills or experience?",
    a: "No advanced skills are required to get started. Most tasks come with step-by-step guidance. Curiosity, creativity and consistent effort are usually enough to complete early projects."
  },
  {
    q: "Can I balance this with school or college?",
    a: "Absolutely. You choose which projects to apply for and work at your own pace. Most projects are designed to be completed in short, focused sessions so they don't interfere with your schedule."
  },
  {
    q: "What age group can join Funngro?",
    a: "Funngro is designed for teens and young adults typically between 14 and 25 years of age who want to gain work experience and earn their first income through digital projects."
  },
  {
    q: "Are the companies on Funngro verified?",
    a: "Yes. Funngro reviews and verifies companies before they can post projects on the platform, so teens always work on legitimate, safe tasks from real brands."
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button
        className="faq-q"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {q}
        <span className="faq-icon" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div className="faq-a" role="region">
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function TeenPage() {
  // Update document title and meta for SEO
  useEffect(() => {
    document.title = "Teenlancer by Funngro – Earn Your First Income with Real Projects in India";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Earn your first income as a teenlancer with Funngro. Work on real projects from top brands, learn skills, and get paid directly to your UPI. Free to join for teens aged 14–25 in India.");
    }
  }, []);

  return (
    <main className="page-teen" id="main-content">
      {/* Structured data for Teen page */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        "name": "Funngro – Teenlancer App",
        "operatingSystem": "ANDROID, IOS",
        "applicationCategory": "BusinessApplication",
        "description": "Earn your first income as a teenlancer with Funngro. Work on real brand projects and get paid to your UPI.",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
        "installUrl": "https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
      })}} />

      {/* HERO */}
      <section className="hero-teen section" aria-label="Teen hero" id="hero">
        <div className="container">
          <div className="hero-teen-inner">
            <div className="animate-fade-up">
              <div className="eyebrow">For Teens &amp; Students in India</div>
              <h1>
                Earn your first income as a{" "}
                <em>Teenlancer</em>
              </h1>
              <p className="hero-desc">
                Work on simple, guided projects from real companies. Get paid directly to your UPI. Build your portfolio and career — all from your phone, on your schedule.
              </p>

              <div className="store-btns" role="group" aria-label="Download Funngro">
                <a
                  href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
                  target="_blank"
                  rel="noreferrer"
                  className="store-btn"
                  aria-label="Download Funngro on Google Play Store"
                >
                  <span className="store-btn-icon">▶</span>
                  <span className="store-btn-text">
                    <span className="store-btn-sub">Get it on</span>
                    <span className="store-btn-name">Google Play</span>
                  </span>
                </a>
                <a
                  href="https://apps.apple.com/in/app/funngro/id1579361075"
                  target="_blank"
                  rel="noreferrer"
                  className="store-btn"
                  aria-label="Download Funngro on Apple App Store"
                >
                  <span className="store-btn-icon">🍎</span>
                  <span className="store-btn-text">
                    <span className="store-btn-sub">Download on the</span>
                    <span className="store-btn-name">App Store</span>
                  </span>
                </a>
              </div>

              <div className="hero-trust" role="list" aria-label="Trust signals">
                <div className="trust-item" role="listitem">
                  <span>⚡</span> Shark Tank India
                </div>
                <span className="trust-dot" aria-hidden="true" />
                <div className="trust-item" role="listitem">
                  <span>👥</span> 45L+ users
                </div>
                <span className="trust-dot" aria-hidden="true" />
                <div className="trust-item" role="listitem">
                  <span>🇮🇳</span> Made for India
                </div>
              </div>
            </div>

            <div className="steps-card animate-fade-up delay-2" id="how-it-works" aria-labelledby="steps-heading">
              <h3 id="steps-heading">Start earning in 4 steps</h3>
              <div className="step-item">
                <div className="step-num" aria-label="Step 1">1</div>
                <div className="step-text">
                  <h4>Create your profile</h4>
                  <p>Download the app, sign up and set up your teenlancer profile in minutes.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-num" aria-label="Step 2">2</div>
                <div className="step-text">
                  <h4>Browse projects</h4>
                  <p>Explore projects from verified brands that match your interests and skills.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-num" aria-label="Step 3">3</div>
                <div className="step-text">
                  <h4>Complete guided tasks</h4>
                  <p>Follow step-by-step instructions to complete and submit your work.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-num" aria-label="Step 4">4</div>
                <div className="step-text">
                  <h4>Get paid instantly</h4>
                  <p>Once approved, withdraw earnings to your UPI ID or bank account.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <div className="stats-strip" role="region" aria-label="Platform statistics">
        <div className="container">
          <div className="stats-inner">
            <div className="stat-item">
              <div className="stat-num">45L+</div>
              <p>Active teenlancers</p>
            </div>
            <div className="stat-item">
              <div className="stat-num">₹1,000+</div>
              <p>Max earning per project</p>
            </div>
            <div className="stat-item">
              <div className="stat-num">6+</div>
              <p>Project categories</p>
            </div>
            <div className="stat-item">
              <div className="stat-num">4.2★</div>
              <p>App store rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* PROJECT CATEGORIES */}
      <section className="section" id="projects" aria-labelledby="categories-heading">
        <div className="container">
          <div className="eyebrow">Project Categories</div>
          <h2 id="categories-heading">Projects you can do as a teen</h2>
          <p style={{color:"var(--text-2)",maxWidth:"580px",marginTop:"0.5rem"}}>
            Choose from a wide range of digital projects designed for teenagers and young students in India. New projects posted regularly from top brands.
          </p>
          <div className="category-grid" role="list">
            {categories.map((cat, i) => (
              <article className="cat-card" key={i} role="listitem">
                <span className="cat-icon" aria-hidden="true">{cat.icon}</span>
                <h3>{cat.title}</h3>
                <p>{cat.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section section-lime-bg" aria-labelledby="benefits-heading">
        <div className="container">
          <div className="eyebrow">Why Teenlancers Love Funngro</div>
          <h2 id="benefits-heading">More than just earning — it's your head start</h2>
          <div className="benefits-grid">
            {benefits.map((b, i) => (
              <div className="benefit-card" key={i}>
                <div className="benefit-icon" aria-hidden="true">{b.icon}</div>
                <div className="benefit-text">
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="section" aria-labelledby="proof-heading">
        <div className="container">
          <div className="eyebrow">Social Proof</div>
          <h2 id="proof-heading">Real brands. Real users. Real earnings.</h2>
          <p style={{color:"var(--text-2)",marginTop:"0.5rem",maxWidth:"560px"}}>
            Funngro was featured on Shark Tank India and has helped over 45 lakh teens across India take their first step towards financial independence and professional growth.
          </p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.25rem",marginTop:"2.5rem"}}>
            {[
              { icon:"⚡", label:"Featured on Shark Tank India", sub:"Validated by India's top investors" },
              { icon:"👥", label:"45 Lakh+ Teenlancers", sub:"And growing every day" },
              { icon:"💳", label:"Instant UPI Payouts", sub:"Withdraw to any UPI instantly" },
              { icon:"🏆", label:"Experience Certificates", sub:"For every project completed" },
            ].map((item, i) => (
              <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--r-lg)",padding:"1.5rem",display:"flex",flexDirection:"column",gap:"0.5rem"}}>
                <span style={{fontSize:"1.8rem"}} aria-hidden="true">{item.icon}</span>
                <strong style={{fontFamily:"var(--font-display)",fontSize:"0.95rem"}}>{item.label}</strong>
                <span style={{fontSize:"0.82rem",color:"var(--text-2)"}}>{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN JOIN */}
      <section className="section section-lime-bg" aria-labelledby="eligibility-heading">
        <div className="container" style={{maxWidth:"780px"}}>
          <div className="eyebrow">Eligibility</div>
          <h2 id="eligibility-heading">Who can become a teenlancer?</h2>
          <p style={{color:"var(--text-2)",marginTop:"0.5rem",marginBottom:"1.5rem"}}>
            Funngro is built for anyone in India between 14 and 25 who wants to work on digital projects, earn money and build real-world experience.
          </p>
          <div className="elig-list">
            {[
              "School students who are curious, creative and want to earn during their free time.",
              "College students looking for part-time income and portfolio experience alongside their studies.",
              "Freelancing beginners who want guided tasks with clear instructions and no prior experience needed.",
              "Anyone aged 14–25 in India with a smartphone and the motivation to take on real projects.",
            ].map((item, i) => (
              <div className="elig-item" key={i}>
                <span className="elig-dot" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <div className="eyebrow">FAQ</div>
          <h2 id="faq-heading">Frequently asked questions</h2>
          <p style={{color:"var(--text-2)",marginTop:"0.5rem"}}>
            Everything teens and parents need to know about teenlancing with Funngro.
          </p>
          <div className="faq-list" role="list">
            {faqs.map((item, i) => (
              <div role="listitem" key={i}>
                <FaqItem q={item.q} a={item.a} />
              </div>
            ))}
          </div>
          {/* FAQ Schema */}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(f => ({
              "@type": "Question",
              "name": f.q,
              "acceptedAnswer": { "@type": "Answer", "text": f.a }
            }))
          })}} />
        </div>
      </section>

      {/* INTERNAL LINK TO COMPANY */}
      <section className="section-sm" aria-label="Navigation link to company page">
        <div className="container">
          <div className="internal-link-block">
            <div>
              <p style={{fontSize:"0.78rem",fontFamily:"var(--font-display)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:"0.5rem"}}>Are you a company?</p>
              <h3 style={{fontSize:"1.25rem",margin:0}}>Looking to hire verified teenlancers for your brand?</h3>
              <p style={{color:"var(--text-2)",fontSize:"0.88rem",marginTop:"0.35rem"}}>See how Funngro works for companies and submit your project requirements.</p>
            </div>
            <Link to="/company" className="btn btn-ghost" style={{flexShrink:0}}>View Company Page →</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <div className="cta-section" role="region" aria-label="Download call to action">
        <div className="container" style={{position:"relative",zIndex:1}}>
          <div className="eyebrow" style={{marginBottom:"0.75rem"}}>Start Today</div>
          <h2>Ready to earn your first income?</h2>
          <p>Join over 45 lakh teenlancers already working with real brands. Download the Funngro app — it's completely free.</p>
          <div className="cta-btns">
            <a
              href="https://play.google.com/store/apps/details?id=com.wishbanc.funngro"
              target="_blank"
              rel="noreferrer"
              className="btn btn-lime btn-lg"
              aria-label="Download Funngro on Google Play Store"
            >
              ▶ Download on Play Store
            </a>
            <a
              href="https://apps.apple.com/in/app/funngro/id1579361075"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-lg"
              aria-label="Download Funngro on Apple App Store"
            >
              🍎 Download on App Store
            </a>
          </div>
          <p style={{marginTop:"1rem",fontSize:"0.8rem",opacity:0.6}}>Available on Android and iOS · Free to join · Earn directly to UPI</p>
        </div>
      </div>
    </main>
  );
}
