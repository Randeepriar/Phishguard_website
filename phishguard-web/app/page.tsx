
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  QrCode,
  Mail,
  FileSearch,
  Activity,
  LockKeyhole,
  Network,
  Fingerprint,
  Menu,
  ChevronRight,
  Zap,
} from "lucide-react";

const capabilities = [
  {
    icon: ScanSearch,
    number: "01",
    title: "URL Intelligence",
    description:
      "Analyze suspicious links through multi-layer security checks and intelligent threat classification.",
  },
  {
    icon: QrCode,
    number: "02",
    title: "QR Code Security",
    description:
      "Identify potentially malicious destinations hidden inside QR codes and detect quishing threats.",
  },
  {
    icon: Mail,
    number: "03",
    title: "Email Analysis",
    description:
      "Inspect suspicious messages and identify phishing indicators before you interact.",
  },
  {
    icon: FileSearch,
    number: "04",
    title: "File Inspection",
    description:
      "Examine supported files for suspicious characteristics and potential phishing indicators.",
  },
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-symbol">
            <ShieldCheck size={25} />
          </span>
          <span>PHISH<span className="brand-accent">GUARD</span></span>
        </a>

        <nav className="nav-links">
          <a href="#platform">Platform</a>
          <a href="#technology">Technology</a>
          <a href="#research">Research</a>
          <a href="#about">About us</a>
        </nav>

        <a href="#scanner" className="nav-button">
          Explore platform <ArrowUpRight size={16} />
        </a>

        <button className="mobile-menu" aria-label="Menu">
          <Menu size={24} />
        </button>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />

        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            INTELLIGENT CYBER THREAT DETECTION
          </div>

          <h1>
            Trust nothing.
            <br />
            <span className="gradient-text">Verify everything.</span>
          </h1>

          <p className="hero-description">
            The digital world moves fast. So do cyber threats.
            PhishGuard brings intelligent phishing and quishing
            detection together in one unified security platform.
          </p>

          <div className="hero-actions">
            <a href="#platform" className="primary-button">
              Discover PhishGuard
              <ArrowUpRight size={18} />
            </a>

            <a href="#technology" className="secondary-button">
              Explore our technology
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="hero-trust">
            <span><LockKeyhole size={15} /> Security-focused</span>
            <span><Activity size={15} /> Multi-layer analysis</span>
          </div>
        </div>

        {/* SECURITY VISUAL */}
        <div className="hero-visual">
          <div className="visual-glow" />

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="central-shield">
            <ShieldCheck size={105} strokeWidth={1.1} />
            <div className="shield-pulse" />
          </div>

          <div className="floating-card card-top">
            <div className="card-icon">
              <ScanSearch size={18} />
            </div>
            <div>
              <span>THREAT ANALYSIS</span>
              <strong>Multi-layer detection</strong>
            </div>
            <span className="live-dot" />
          </div>

          <div className="floating-card card-bottom">
            <div className="card-icon">
              <Fingerprint size={19} />
            </div>
            <div>
              <span>INTELLIGENCE ENGINE</span>
              <strong>Analysis ready</strong>
            </div>
            <ShieldCheck size={19} className="success-icon" />
          </div>

          <div className="visual-label">
            <span>PHISHGUARD INTELLIGENCE</span>
            <span>01 / 04</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>BUILT FOR A MORE SECURE DIGITAL WORLD</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section" id="about">
        <div className="section-label">
          <span>01</span> / THE PHISHGUARD APPROACH
        </div>

        <div className="intro-content">
          <h2>
            Security begins
            <br />
            with <span className="gradient-text">awareness.</span>
          </h2>

          <p>
            One suspicious link. One unexpected QR code.
            One convincing message. A single interaction
            can expose you to a threat.
            <br /><br />
            PhishGuard is designed to help identify
            suspicious digital content through a unified
            multi-layer analysis experience.
          </p>
        </div>
      </section>

      {/* PLATFORM */}
      <section className="platform-section" id="platform">
        <div className="section-label">
          <span>02</span> / OUR PLATFORM
        </div>

        <div className="section-heading">
          <div>
            <h2>Multiple threats.<br />
              <span className="gradient-text">One intelligence layer.</span>
            </h2>
            <p>
              Explore the different ways PhishGuard
              analyzes suspicious digital content.
            </p>
          </div>

          <a href="#scanner" className="text-link">
            Explore capabilities <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="capability-grid">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article className="capability-card" key={item.number}>
                <div className="capability-top">
                  <div className="capability-icon">
                    <Icon size={24} />
                  </div>
                  <span>{item.number}</span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <a href="#scanner" className="card-link">
                  Discover more <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="technology-section" id="technology">
        <div className="technology-visual">
          <div className="tech-circle">
            <div className="tech-ring ring-a" />
            <div className="tech-ring ring-b" />
            <div className="tech-core">
              <Network size={55} />
              <span>INTELLIGENCE</span>
            </div>
            <span className="tech-node node-a" />
            <span className="tech-node node-b" />
            <span className="tech-node node-c" />
          </div>
        </div>

        <div className="technology-content">
          <div className="section-label">
            <span>03</span> / UNDER THE HOOD
          </div>

          <h2>
            Intelligence
            <br />
            meets <span className="gradient-text">security.</span>
          </h2>

          <p>
            PhishGuard combines machine learning research,
            security analysis and a unified detection workflow
            to assess suspicious content.
          </p>

          <div className="tech-feature">
            <Zap size={19} />
            <div>
              <strong>Hybrid machine learning</strong>
              <span>CNN and XGBoost research pipeline</span>
            </div>
          </div>

          <div className="tech-feature">
            <ShieldAlert size={19} />
            <div>
              <strong>Multi-layer analysis</strong>
              <span>Different input types, unified assessment</span>
            </div>
          </div>

          <div className="tech-feature">
            <Activity size={19} />
            <div>
              <strong>Explainable results</strong>
              <span>Risk indicators and analysis insights</span>
            </div>
          </div>
        </div>
      </section>

      {/* SCANNER CTA */}
      <section className="scanner-section" id="scanner">
        <div className="scanner-glow" />

        <div className="scanner-content">
          <span className="section-label">04 / TAKE THE FIRST STEP</span>
          <h2>
            Think before you
            <br />
            <span className="gradient-text">click.</span>
          </h2>

          <p>
            Explore the PhishGuard platform and discover
            a more informed way to approach digital threats.
          </p>

          <a href="#about" className="primary-button">
            Explore PhishGuard <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="research">
        <div className="footer-top">
          <a href="#" className="brand">
            <span className="brand-symbol">
              <ShieldCheck size={25} />
            </span>
            <span>PHISH<span className="brand-accent">GUARD</span></span>
          </a>

          <span className="footer-tagline">
            Check before you trust.
          </span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 PhishGuard. All rights reserved.</span>
          <span>Built with security in mind.</span>
        </div>
      </footer>
    </main>
  );
}
