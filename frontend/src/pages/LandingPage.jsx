import { useNavigate } from "react-router-dom";
import { getUserSession, clearUserSession } from "../assets/store";
import { useState, useEffect, useRef } from "react";
import "../styles/landing.css";

export default function LandingPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getUserSession());
  const [open, setOpen] = useState(false);

  const logout = () => {
    clearUserSession();
    setUser(null);
    navigate("/");
  };

  return (
    <div className="landing">

      {/* ── NAVBAR ── */}
      <nav className="land-nav">
        <div className="logo" onClick={() => navigate("/")}>
          🔍 <span>Find<span className="gold">It</span></span>
        </div>
        <div className="nav-links">
          <a href="#how">How It Works</a>
          <a href="#features">Features</a>
          <a href="#stats">Stats</a>
        </div>
        <div className="nav-user">
          {user ? (
            <div className="profile-wrapper">
              <div className="profile" onClick={() => setOpen(!open)}>
                <div className="avatar">{user?.fullName?.charAt(0).toUpperCase()}</div>
                <span className="hi-text">Hi, {user?.fullName?.split(" ")[0]}</span>
              </div>
              {open && (
                <div className="dropdown">
                  <button onClick={() => { navigate("/dashboard"); setOpen(false); }}>Dashboard</button>
                  <button onClick={() => { navigate("/Profile"); setOpen(false); }}>Profile</button>
                  <button onClick={logout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button className="ghost" onClick={() => navigate("/login")}>Login</button>
              <button className="gold-btn" onClick={() => navigate("/register")}>Get Started →</button>
            </>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <span className="badge">Lost &amp; Found Platform</span>
        <h1>
          Find<span className="gold">It</span>
          <span>Reunite What Matters</span>
        </h1>
        <p>
          Lost something? Found something? We help reunite people
          with their belongings — fast, secure, and city-wide.
        </p>
        <div className="hero-actions">
          <button className="main-btn" onClick={() => navigate("/register")}>Get Started Free →</button>
          <button className="outline-btn" onClick={() => navigate("/login")}>Login to Dashboard</button>
        </div>
        <div className="pills">
          <span>🟡 10K+ Users</span>
          <span>🟣 25K+ Reports</span>
          <span>🔵 8.5K+ Recovered</span>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how">
        <h2>Three steps to reunite</h2>
        <p className="section-sub">Simple, fast, and effective — designed for everyone.</p>
        <div className="cards">
          <Card icon="📋" title="Report Lost Item"
            text="Describe your lost item with details and location. Our system indexes it instantly for matching." />
          <Card icon="📍" title="Report Found Item"
            text="Submit found items so owners can locate them. Every report is verified and stored securely." />
          <Card icon="✅" title="Get Matched"
            text="Our system automatically matches lost and found reports using smart filters and location data." />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features">
        <h2>Built for speed &amp; trust</h2>
        <p className="section-sub">Every feature is designed to make recovery faster and more reliable.</p>
        <div className="cards">
          <Card icon="🔍" title="Smart Search"      text="Find items using keyword filters, categories, and location-based matching." />
          <Card icon="📡" title="Location Matching" text="Nearby item detection using geo-tagging and city-wide coverage." />
          <Card icon="🔐" title="Secure System"     text="Role-based access with admin oversight and user data protection." />
          <Card icon="⚡" title="Instant Reporting" text="Submit a report in under two minutes from any device, anywhere." />
          <Card icon="🌆" title="City Coverage"     text="One unified registry covering your entire city — no gaps." />
          <Card icon="📊" title="Recovery Tracking" text="Real-time status updates from reported to recovered." />
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats">
        <div className="stats">
          <h2>Real impact city-wide</h2>
          <div className="stat-box">
            <CountStat target={10000} suffix="K+" label="Active Users" display="10K+" />
            <CountStat target={25000} suffix="K+" label="Total Reports" display="25K+" />
            <CountStat target={8500}  suffix="K+" label="Items Recovered" display="8.5K+" />
            <CountStat target={94}    suffix="%"  label="Match Accuracy" display="94%" />
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-section">
        <div className="cta-box">
          <h2>Ready to find what's lost?</h2>
          <p>Join thousands of users who've already reunited with their belongings.</p>
          <div className="cta-actions">
            <button className="main-btn" onClick={() => navigate("/register")}>Create Free Account →</button>
            <button className="outline-btn" onClick={() => navigate("/login")}>Login</button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="find-footer">
        <div className="footer-grid">
          <div>
            <h3 className="footer-logo">🔍 Find<span>It</span></h3>
            <p>AI-powered lost and found platform to reconnect people with their belongings across the city.</p>
          </div>
          <div>
            <h4>Product</h4>
            <p>Features</p>
            <p>How It Works</p>
            <p>Stats</p>
          </div>
          <div>
            <h4>Company</h4>
            <p>About</p>
            <p>Contact</p>
          </div>
          <div>
            <h4>Legal</h4>
            <p>Privacy</p>
            <p>Terms</p>
            <p>Security</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 FindIt. All rights reserved.</span>
          <span>🟢 All systems operational</span>
        </div>
      </footer>

    </div>
  );
}

/* ── Animated counter stat ── */
function CountStat({ target, suffix, label, display }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [started, target]);

  const formatted = () => {
    if (suffix === "%") return `${count}%`;
    if (target >= 10000) return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}K+`;
    return display;
  };

  return (
    <div ref={ref} className="stat-item">
      <h3 className="stat-num">{started ? formatted() : "0"}</h3>
      <p className="stat-label">{label}</p>
    </div>
  );
}

function Card({ icon, title, text }) {
  return (
    <div className="card">
      <div style={{ fontSize: 22, marginBottom: 14 }}>{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}