import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700;800;900&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  html, body, #root {
    width: 100%;
    min-height: 100vh;
    margin: 0;
    padding: 0;
    font-family: 'Nunito Sans', sans-serif;
  }

  .olive-root {
    font-family: 'Nunito Sans', sans-serif;
    background: #f4f1ea;
    color: #1a2e0f;
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
  }

  /* ── BLOBS ── */
  .blob {
    position: fixed;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.15;
    pointer-events: none;
    z-index: 0;
  }
  .blob1 { width: 420px; height: 420px; background: #6aaa3a; top: -120px; right: -120px; }
  .blob2 { width: 320px; height: 320px; background: #c8e090; bottom: 80px; left: -80px; }

  /* ── NAV ── */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 56px;
    background: #f4f1ea;
    position: sticky;
    top: 0;
    z-index: 100;
    width: 100%;
  }
  .nav-logo {
    display: flex;
    align-items: center;
    gap: 7px;
    font-weight: 900;
    font-size: 21px;
    color: #2d4a1e;
    text-decoration: none;
    z-index: 101;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 28px;
  }
  .nav-links a {
    text-decoration: none;
    color: #2d4a1e;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 3px;
    cursor: pointer;
  }
  .nav-right {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .nav-signin {
    font-size: 14px;
    font-weight: 600;
    color: #2d4a1e;
    cursor: pointer;
    text-decoration: none;
  }
  .nav-cta {
    background: #2d4a1e;
    color: #fff;
    border: none;
    border-radius: 26px;
    padding: 11px 24px;
    font-size: 14px;
    font-weight: 800;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: 'Nunito Sans', sans-serif;
    transition: background 0.2s;
    white-space: nowrap;
  }
  .nav-cta:hover { background: #1a2e0f; }

  /* Hamburger — hidden on desktop */
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    z-index: 101;
  }
  .hamburger span {
    display: block;
    width: 24px;
    height: 2.5px;
    background: #2d4a1e;
    border-radius: 2px;
    transition: all 0.3s;
    transform-origin: center;
  }
  .hamburger.open span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

  /* Mobile drawer */
  .mobile-menu {
    display: none;
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 100vh;
    background: #f4f1ea;
    z-index: 99;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 28px;
    padding: 80px 24px 40px;
  }
  .mobile-menu.open { display: flex; }
  .mobile-menu a {
    text-decoration: none;
    color: #2d4a1e;
    font-size: 22px;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .mobile-cta {
    background: #2d4a1e;
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 14px 36px;
    font-size: 16px;
    font-weight: 800;
    cursor: pointer;
    font-family: 'Nunito Sans', sans-serif;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
  }

  /* ── HERO ── */
  .hero {
    text-align: center;
    padding: 52px 24px 0;
    width: 100%;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }
  .trust-badge {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 28px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .trust-avatars { display: flex; }
  .avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 2px solid #f4f1ea;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 800;
    color: #2d4a1e;
    margin-left: -9px;
  }
  .avatar:first-child { margin-left: 0; }
  .trust-text { font-size: 13px; color: #4a6a35; font-weight: 600; }

  .hero h1 {
    font-size: 56px;
    font-weight: 900;
    line-height: 1.1;
    color: #1a2e0f;
    letter-spacing: -1.5px;
    margin-bottom: 20px;
  }
  .hero-sub {
    font-size: 15px;
    color: #5a7048;
    line-height: 1.65;
    max-width: 480px;
    margin: 0 auto 34px;
    font-weight: 500;
  }
  .hero-btns {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 24px;
    margin-bottom: 52px;
    flex-wrap: wrap;
  }
  .btn-ios {
    background: #2d4a1e;
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 14px 28px;
    font-size: 14px;
    font-weight: 800;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'Nunito Sans', sans-serif;
    transition: background 0.2s;
  }
  .btn-ios:hover { background: #1a2e0f; }
  .btn-community {
    font-size: 14px;
    font-weight: 700;
    color: #2d4a1e;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    text-decoration: none;
    white-space: nowrap;
  }

  /* ── PHONE WRAP ── */
  .phone-wrap {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    position: relative;
    z-index: 1;
  }
  .phone-side {
    width: 155px;
    height: 290px;
    background: rgba(255,255,255,0.42);
    border-radius: 28px;
    border: 1.5px solid rgba(255,255,255,0.65);
    overflow: hidden;
    margin-bottom: 36px;
    opacity: 0.7;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .phone-side-left  { transform: rotate(-6deg) translateX(28px); }
  .phone-side-right { transform: rotate(6deg) translateX(-28px); }
  .phone-side-inner {
    width: 100%; height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 24px;
  }
  .phone-side-card { width: 68%; height: 68%; border-radius: 12px; opacity: 0.6; }

  .phone-main {
    width: 230px;
    background: #fff;
    border-radius: 38px;
    border: 1.5px solid #e0ddd5;
    box-shadow: 0 32px 80px rgba(45,74,30,0.20), 0 8px 24px rgba(45,74,30,0.10);
    z-index: 2;
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
  }
  .phone-notch {
    width: 68px; height: 18px;
    background: #1a2e0f;
    border-radius: 0 0 14px 14px;
    margin: 0 auto;
    display: block;
  }
  .phone-content { padding: 14px 14px 16px; }

  /* ── PRODUCT CARD ── */
  .product-row { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .product-img {
    width: 52px; height: 52px;
    border-radius: 10px;
    background: linear-gradient(135deg, #e8e0cc, #d0c49a);
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
  }
  .product-name-text { font-size: 11.5px; font-weight: 800; color: #1a2e0f; line-height: 1.35; }
  .product-by { font-size: 10px; color: #7a9060; font-weight: 600; margin-top: 3px; }
  .score-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .score-num { font-size: 23px; font-weight: 900; color: #e85c2a; line-height: 1; }
  .score-label { font-size: 8.5px; color: #9aaa88; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; line-height: 1.3; margin-top: 2px; }
  .heart-share { display: flex; gap: 10px; color: #b0c090; font-size: 15px; }
  .oliver-box { background: #f7f4ee; border-radius: 12px; padding: 10px 12px; }
  .oliver-header { display: flex; align-items: center; gap: 7px; margin-bottom: 6px; }
  .oliver-icon {
    width: 20px; height: 20px;
    background: #2d4a1e;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .oliver-name { font-size: 11px; font-weight: 800; color: #2d4a1e; }
  .oliver-says { font-size: 9.5px; color: #4a6a35; line-height: 1.55; font-style: italic; }
  .breakdown-label {
    font-size: 9.5px; font-weight: 800; color: #2d4a1e;
    text-transform: uppercase; letter-spacing: 0.8px; margin-top: 10px; display: block;
  }

  /* ══════════════════════════════════
     LARGE DESKTOP  ≥ 1280px
  ══════════════════════════════════ */
  @media (min-width: 1280px) {
    .nav { padding: 18px 80px; }
    .nav-links { gap: 36px; }
    .hero h1 { font-size: 64px; letter-spacing: -2px; }
    .hero-sub { font-size: 16px; max-width: 540px; }
    .phone-main { width: 260px; }
    .phone-side { width: 180px; height: 330px; }
  }

  /* ══════════════════════════════════
     TABLET  ≤ 1024px
  ══════════════════════════════════ */
  @media (max-width: 1024px) {
    .nav { padding: 16px 32px; }
    .nav-links { gap: 18px; }
    .nav-links a { font-size: 13px; }
    .hero { padding: 44px 32px 0; }
    .hero h1 { font-size: 44px; letter-spacing: -1px; }
  }

  /* ══════════════════════════════════
     TABLET / LARGE MOBILE  ≤ 768px
     Hamburger menu, no side phones
  ══════════════════════════════════ */
  @media (max-width: 768px) {
    .nav { padding: 14px 20px; }
    .nav-links, .nav-signin, .nav-cta { display: none; }
    .hamburger { display: flex; }

    .hero { padding: 36px 20px 0; }
    .hero h1 { font-size: 36px; letter-spacing: -0.8px; margin-bottom: 16px; }
    .hero-sub { font-size: 14px; max-width: 100%; margin-bottom: 28px; }
    .hero-btns { flex-direction: column; align-items: center; gap: 16px; margin-bottom: 40px; }
    .btn-ios { width: 100%; max-width: 280px; justify-content: center; }

    .trust-badge { gap: 8px; }
    .trust-text { font-size: 12px; }

    .phone-side { display: none; }
    .phone-main { width: 200px; border-radius: 30px; }
    .phone-notch { width: 56px; height: 15px; }
    .phone-content { padding: 10px 10px 12px; }
    .product-name-text { font-size: 10px; }
    .score-num { font-size: 19px; }
    .oliver-says { font-size: 8.5px; }

    .blob1 { width: 260px; height: 260px; }
    .blob2 { width: 200px; height: 200px; }
  }

  /* ══════════════════════════════════
     MOBILE  ≤ 480px
  ══════════════════════════════════ */
  @media (max-width: 480px) {
    .hero h1 { font-size: 30px; letter-spacing: -0.5px; }
    .hero-sub { font-size: 13px; }
    .phone-main { width: 180px; border-radius: 26px; }
    .phone-notch { width: 48px; height: 13px; }
    .phone-content { padding: 8px 8px 10px; }
    .product-img { width: 42px; height: 42px; }
    .product-name-text { font-size: 9px; }
    .product-by { font-size: 8.5px; }
    .score-num { font-size: 17px; }
    .oliver-says { font-size: 7.5px; }
    .oliver-name { font-size: 9.5px; }
    .oliver-icon { width: 16px; height: 16px; }
    .breakdown-label { font-size: 8px; }
  }

  /* ══════════════════════════════════
     VERY SMALL  ≤ 360px
  ══════════════════════════════════ */
  @media (max-width: 360px) {
    .hero h1 { font-size: 26px; }
    .btn-ios { padding: 12px 20px; font-size: 13px; }
    .phone-main { width: 158px; border-radius: 22px; }
  }
`;

function LogoIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 36 36" fill="none">
      <ellipse cx="18" cy="22" rx="13" ry="11" fill="#2d4a1e" />
      <ellipse cx="18" cy="21" rx="11" ry="9.5" fill="#4a7c2f" />
      <path
        d="M18 10 Q22 4 28 6"
        stroke="#2d4a1e"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="18" cy="21" rx="8" ry="7" fill="#5a9238" />
      <path
        d="M12 21 Q18 16 24 21"
        stroke="#4a7c2f"
        strokeWidth="1.2"
        fill="none"
        opacity=".6"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M2 4l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path
        d="M2 7h10M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function OliverIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8z"
        fill="#fff"
        fillOpacity=".25"
      />
      <path
        d="M7 10c0-1.66 1.34-3 3-3s3 1.34 3 3"
        stroke="#fff"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="10" cy="13" r="1" fill="#fff" />
    </svg>
  );
}

const avatarColors = ["#d4c5a0", "#b5c99a", "#c9b99a", "#a8bf8a", "#c8d0a8"];
const avatarLabels = ["K", "M", "S", "J", "R"];
const navItems = [
  "Solutions",
  "Features",
  "Pricing",
  "Blog",
  "Restaurants",
  "Food",
];
const withDropdown = new Set(["Solutions", "Blog", "Food"]);

export default function OliveLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{styles}</style>
      <div className="olive-root">
        <div className="blob blob1" />
        <div className="blob blob2" />

        {/* ── NAV ── */}
        <nav className="nav">
          <a href="#" className="nav-logo">
            <LogoIcon />
            olive
          </a>

          {/* Desktop links */}
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item} href="#">
                {item}
                {withDropdown.has(item) && <ChevronDown />}
              </a>
            ))}
          </div>

          {/* Desktop right */}
          <div className="nav-right">
            <a href="#" className="nav-signin">
              Sign in
            </a>
            <button className="nav-cta">
              Get Olive <ArrowRight />
            </button>
          </div>

          {/* Hamburger (mobile only) */}
          <button
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </nav>

        {/* Mobile full-screen menu */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a key={item} href="#" onClick={() => setMenuOpen(false)}>
              {item}
              {withDropdown.has(item) && <ChevronDown />}
            </a>
          ))}
          <a href="#" onClick={() => setMenuOpen(false)}>
            Sign in
          </a>
          <button className="mobile-cta" onClick={() => setMenuOpen(false)}>
            Get Olive <ArrowRight size={16} />
          </button>
        </div>

        {/* ── HERO ── */}
        <section className="hero">
          <div className="trust-badge">
            <div className="trust-avatars">
              {avatarLabels.map((label, i) => (
                <div
                  key={i}
                  className="avatar"
                  style={{ background: avatarColors[i] }}
                >
                  {label}
                </div>
              ))}
            </div>
            <span className="trust-text">
              Trusted by thousands of healthy families
            </span>
          </div>

          <h1>
            The Safest Way to
            <br />
            Shop for Groceries
          </h1>

          <p className="hero-sub">
            Use the Olive Food Scanner App to Instantly Eliminate Harmful
            Ingredients from Your Family's Diet and Get Expert-Backed Food
            Insights
          </p>

          <div className="hero-btns">
            <button className="btn-ios">
              <AppleIcon />
              Download for iOS
            </button>
            <a href="#" className="btn-community">
              Join the Olive Community &nbsp;→
            </a>
          </div>

          {/* ── PHONE MOCKUP ── */}
          <div className="phone-wrap">
            <div className="phone-side phone-side-left">
              <div
                className="phone-side-inner"
                style={{
                  background: "linear-gradient(135deg,#e8e4d8,#d4ccb8)",
                }}
              >
                <div
                  className="phone-side-card"
                  style={{
                    background: "linear-gradient(135deg,#c8bc98,#b8a880)",
                  }}
                />
              </div>
            </div>

            <div className="phone-main">
              <span className="phone-notch" />
              <div className="phone-content">
                <div className="product-row">
                  <div className="product-img">
                    <svg width="38" height="38" viewBox="0 0 52 52">
                      <rect width="52" height="52" fill="#e8e4d8" />
                      <rect
                        x="8"
                        y="14"
                        width="36"
                        height="24"
                        rx="5"
                        fill="#c8bc98"
                      />
                      <rect
                        x="14"
                        y="20"
                        width="24"
                        height="12"
                        rx="3"
                        fill="#b8a880"
                      />
                      <rect
                        x="17"
                        y="23"
                        width="18"
                        height="2"
                        rx="1"
                        fill="#a89870"
                      />
                      <rect
                        x="17"
                        y="27"
                        width="14"
                        height="2"
                        rx="1"
                        fill="#a89870"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="product-name-text">
                      Fig and Olive Crackers, Fig
                      <br />
                      and Olive
                    </div>
                    <div className="product-by">Lesley Shows</div>
                  </div>
                </div>

                <div className="score-row">
                  <div>
                    <div className="score-num">46/100</div>
                    <div className="score-label">
                      Nutri
                      <br />
                      Score
                    </div>
                  </div>
                  <div className="heart-share">
                    <span>♡</span>
                    <span style={{ fontSize: "13px" }}>↗</span>
                  </div>
                </div>

                <div className="oliver-box">
                  <div className="oliver-header">
                    <div className="oliver-icon">
                      <OliverIcon />
                    </div>
                    <span className="oliver-name">Oliver Says:</span>
                  </div>
                  <p className="oliver-says">
                    "This product's low score mostly comes from the processed
                    sugars, like honey and brown sugar, which can impact your
                    family's health when consumed frequently, especially for
                    kids who are still developing. Additionally, there are
                    several additives that aren't ideal for your goal of
                    avoiding processed foods, making this a choice to consider
                    more carefully."
                  </p>
                </div>
                <span className="breakdown-label">Breakdown</span>
              </div>
            </div>

            <div className="phone-side phone-side-right">
              <div
                className="phone-side-inner"
                style={{
                  background: "linear-gradient(135deg,#e0ddd5,#ccc8b8)",
                }}
              >
                <div
                  className="phone-side-card"
                  style={{
                    background: "linear-gradient(135deg,#c0b898,#b0a878)",
                  }}
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
