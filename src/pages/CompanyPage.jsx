import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "✍️",
    title: "Content & Copywriting",
    desc: "Blogs, short articles, product descriptions and website copy written in the authentic voice of Gen Z — because teens know how teens read."
  },
  {
    icon: "📱",
    title: "Social Media & UGC",
    desc: "Reels, posts, memes and user-generated content that feels native on Instagram, YouTube Shorts and other platforms your audience actually uses."
  },
  {
    icon: "🎨",
    title: "Graphics & Basic Design",
    desc: "Thumbnails, story creatives, simple banners and social posts aligned with your brand guidelines, delivered fast and cost-effectively."
  },
  {
    icon: "🧪",
    title: "App & UX Testing",
    desc: "Hands-on feedback from real teen users on your app, website or product before launch — the audience insight you can't buy elsewhere."
  },
  {
    icon: "📊",
    title: "Research & Youth Surveys",
    desc: "Online surveys, college polls and qualitative insights that reveal what young Indian consumers actually think, want and buy."
  },
  {
    icon: "🎓",
    title: "Campus Ambassador Programs",
    desc: "Drive awareness in schools and colleges through motivated campus reps who are already embedded in your target audience."
  },
];

const whyTeens = [
  { icon: "🧠", title: "Native digital mindset", desc: "Teens live on the platforms you're trying to reach. Their instincts about what works are sharper than most agencies." },
  { icon: "💡", title: "Fresh, authentic ideas", desc: "Real Gen Z perspectives that resonate with youth audiences — not polished corporate content that feels manufactured." },
  { icon: "⚡", title: "Fast turnaround", desc: "Motivated teens complete simple digital tasks quickly. Most projects are delivered within 48–72 hours." },
  { icon: "💰", title: "Cost-effective execution", desc: "Access youth talent at a fraction of the cost of traditional freelancers or agencies, with quality you can count on." },
];

export default function CompanyPage() {
  const [formState, setFormState] = useState({
    name: "", company: "", email: "", projectType: "", details: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Hire Teenlancers – Smart Teen Talent for Your Brand | Funngro";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Hire verified teenlancers from Funngro for social media, UGC, content, app testing, research and campus marketing. Smart, cost-effective youth talent for fast-growing Indian brands.");
    }
  }, []);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="page-company" id="main-content">
      {/* HERO */}
      <section className="hero-company section" aria-label="Company hero" id="hero">
        <div className="container">
          <div className="hero-company-inner">
            <div className="animate-fade-up">
              <div className="eyebrow coral">For Companies &amp; Brands</div>
              <h1>
                Smart companies hire<br />
                <em>smart teen talent</em>
              </h1>
              <p style={{color:"var(--text-2)",fontSize:"1.08rem",maxWidth:"500px",margin:"1.25rem 0 2rem"}}>
                Unlock India's most digitally-native workforce. Funngro connects your brand with verified teenlancers for content, UGC, testing, research and campus campaigns — fast, fresh and cost-effective.
              </p>
              <div className="hero-cta-row">
                <a href="#contact" className="btn btn-coral btn-lg">Request Teenlancer Team</a>
                <a href="#how-it-works" className="btn btn-ghost btn-lg">See How It Works</a>
              </div>
              <div style={{marginTop:"1.75rem",display:"flex",gap:"0.75rem",flexWrap:"wrap"}}>
                <div className="badge badge-coral">⚡ Shark Tank India</div>
                <div className="badge badge-coral">45L+ Teenlancers</div>
                <div className="badge badge-coral">Fast Delivery</div>
              </div>
            </div>

            <div className="steps-card animate-fade-up delay-2" aria-labelledby="why-hire-heading">
              <h3 id="why-hire-heading" style={{color:"var(--coral)"}}>Why teenlancers?</h3>
              {whyTeens.map((item, i) => (
                <div className="step-item" key={i}>
                  <div className="step-num coral" aria-hidden="true">{item.icon}</div>
                  <div className="step-text">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-strip" role="region" aria-label="Platform statistics">
        <div className="container">
          <div className="stats-inner">
            <div className="stat-item">
              <div className="stat-num" style={{color:"var(--coral)"}}>45L+</div>
              <p>Teenlancers available</p>
            </div>
            <div className="stat-item">
              <div className="stat-num" style={{color:"var(--coral)"}}>6+</div>
              <p>Service categories</p>
            </div>
            <div className="stat-item">
              <div className="stat-num" style={{color:"var(--coral)"}}>48hr</div>
              <p>Typical turnaround</p>
            </div>
            <div className="stat-item">
              <div className="stat-num" style={{color:"var(--coral)"}}>100%</div>
              <p>Verified teen talent</p>
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="section" id="services" aria-labelledby="services-heading">
        <div className="container">
          <div className="eyebrow coral">Services</div>
          <h2 id="services-heading">What teenlancers can do for your brand</h2>
          <p style={{color:"var(--text-2)",maxWidth:"580px",marginTop:"0.5rem"}}>
            Engage youth talent across multiple digital functions to support your marketing, product and research teams — at a fraction of traditional agency costs.
          </p>
          <div className="services-grid" role="list">
            {services.map((svc, i) => (
              <article className="service-card" key={i} role="listitem">
                <span className="cat-icon" aria-hidden="true">{svc.icon}</span>
                <h3>{svc.title}</h3>
                <p style={{fontSize:"0.82rem",color:"var(--text-2)",marginTop:"0.35rem"}}>{svc.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-coral-bg" id="how-it-works" aria-labelledby="process-heading">
        <div className="container">
          <div className="eyebrow coral">The Process</div>
          <h2 id="process-heading">How Funngro works for companies</h2>
          <p style={{color:"var(--text-2)",maxWidth:"560px",marginTop:"0.5rem"}}>
            A simple three-step process from sharing your requirement to receiving finished work from motivated teen talent.
          </p>
          <div className="process-steps" role="list">
            {[
              {
                num: "1",
                title: "Share your requirement",
                desc: "Tell us what you need — content, UGC, testing, research or a campus program — along with your timeline and expected outcomes."
              },
              {
                num: "2",
                title: "Get matched with talent",
                desc: "Funngro curates the right teenlancers based on skills, interest and availability so you work only with motivated young creators."
              },
              {
                num: "3",
                title: "Review & scale",
                desc: "Review deliverables, share feedback through the platform and scale successful campaigns into ongoing youth-driven projects."
              },
            ].map((step, i) => (
              <div className="process-step" key={i} role="listitem">
                <div className="process-num" aria-label={`Step ${step.num}`}>{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="section" aria-labelledby="proof-heading">
        <div className="container">
          <div className="eyebrow coral">Trust &amp; Proof</div>
          <h2 id="proof-heading">Why brands trust the teenlancer model</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1.25rem",marginTop:"2.5rem"}}>
            {[
              { icon:"📺", label:"Shark Tank India", sub:"Business model validated by India's top investors on national TV" },
              { icon:"👥", label:"45L+ Teenlancers", sub:"A growing, motivated talent pool across India" },
              { icon:"🏢", label:"500+ Brand Campaigns", sub:"Successfully completed across multiple categories" },
              { icon:"🇮🇳", label:"Pan-India Reach", sub:"Teenlancers from metros and tier-2 cities across India" },
            ].map((item, i) => (
              <div key={i} style={{background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--r-lg)",padding:"1.5rem"}}>
                <span style={{fontSize:"1.8rem",display:"block",marginBottom:"0.5rem"}} aria-hidden="true">{item.icon}</span>
                <strong style={{fontFamily:"var(--font-display)",fontSize:"0.95rem",display:"block",marginBottom:"0.3rem"}}>{item.label}</strong>
                <span style={{fontSize:"0.82rem",color:"var(--text-2)"}}>{item.sub}</span>
              </div>
            ))}
          </div>

          <div style={{marginTop:"2.5rem"}}>
            <p style={{color:"var(--text-2)",fontSize:"0.85rem",marginBottom:"1rem"}}>Trusted by companies working in:</p>
            <div className="brands-row" role="list">
              {["D2C Brands","Ed-Tech","FMCG","Fashion & Lifestyle","Mobile Apps","Food & Beverage","Gaming","Fintech","Health & Wellness","Media & Entertainment"].map((b, i) => (
                <span className="brand-chip" key={i} role="listitem">{b}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERNAL LINK TO TEEN */}
      <section className="section-sm" aria-label="Navigation link to teen page">
        <div className="container">
          <div className="internal-link-block">
            <div>
              <p style={{fontSize:"0.78rem",fontFamily:"var(--font-display)",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-3)",marginBottom:"0.5rem"}}>Understand the other side</p>
              <h3 style={{fontSize:"1.25rem",margin:0}}>Want to see how teens experience Funngro?</h3>
              <p style={{color:"var(--text-2)",fontSize:"0.88rem",marginTop:"0.35rem"}}>Explore the teen page to understand how projects, guidance and earnings work for teenlancers.</p>
            </div>
            <Link to="/teen" className="btn btn-ghost" style={{flexShrink:0}}>View Teen Page →</Link>
          </div>
        </div>
      </section>

      {/* LEAD FORM */}
      <section className="section section-coral-bg" id="contact" aria-labelledby="contact-heading">
        <div className="container">
          <div style={{textAlign:"center",marginBottom:"1rem"}}>
            <div className="eyebrow coral">Get Started</div>
            <h2 id="contact-heading">Get smart teen talent for your next campaign</h2>
            <p style={{color:"var(--text-2)",maxWidth:"520px",margin:"0.5rem auto 0"}}>
              Share your requirements below and our team will reach out with a curated teenlancer proposal for your brand.
            </p>
          </div>

          {submitted ? (
            <div style={{textAlign:"center",padding:"3rem",background:"var(--surface)",borderRadius:"var(--r-xl)",border:"1px solid rgba(255,91,59,0.3)",maxWidth:"680px",margin:"2.5rem auto 0"}}>
              <div style={{fontSize:"3rem",marginBottom:"1rem"}}>✅</div>
              <h3 style={{fontSize:"1.5rem",marginBottom:"0.5rem"}}>Requirement submitted!</h3>
              <p style={{color:"var(--text-2)"}}>Thanks for reaching out. The Funngro team will review your requirement and get back to you shortly.</p>
            </div>
          ) : (
            <div className="lead-form-wrap" role="form" aria-label="Company lead form">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="name">Your name *</label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company name *</label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Your company or brand name"
                      value={formState.company}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Work email *</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@company.com"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="projectType">Project type</label>
                    <select id="projectType" value={formState.projectType} onChange={handleChange}>
                      <option value="" disabled>Select a category</option>
                      <option value="content">Content &amp; copywriting</option>
                      <option value="social">Social media &amp; UGC</option>
                      <option value="design">Graphics &amp; basic design</option>
                      <option value="testing">App / website testing</option>
                      <option value="research">Research &amp; surveys</option>
                      <option value="campus">Campus ambassador program</option>
                      <option value="other">Something else</option>
                    </select>
                  </div>
                  <div className="form-group full">
                    <label htmlFor="details">Project details</label>
                    <textarea
                      id="details"
                      rows="4"
                      placeholder="Briefly describe what you want teenlancers to work on, your target audience and any key deliverables."
                      value={formState.details}
                      onChange={handleChange}
                      aria-label="Project details"
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-coral btn-lg" style={{width:"100%",justifyContent:"center",marginTop:"0.25rem"}}>
                  Submit Requirement →
                </button>
                <p style={{textAlign:"center",fontSize:"0.78rem",color:"var(--text-3)",marginTop:"0.75rem"}}>
                  This is a concept form for the Funngro revamp task. Replace with real submission logic before production.
                </p>
              </form>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
