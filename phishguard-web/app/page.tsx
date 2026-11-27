
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ScanSearch,
  QrCode,
  Mail,
  FileSearch,
  BrainCircuit,
  Network,
  Fingerprint,
  Activity,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
} from "lucide-react";


const capabilities = [
  {
    number: "01",
    icon: ScanSearch,
    title: "URL Detection",
    description:
      "Examine suspicious URLs and identify characteristics that may indicate phishing or unsafe destinations.",
    href: "/platform?type=url",
  },
  {
    number: "02",
    icon: QrCode,
    title: "QR Code Detection",
    description:
      "Reveal encoded destinations and assess suspicious QR codes before opening their links.",
    href: "/platform?type=qr",
  },
  {
    number: "03",
    icon: Mail,
    title: "Email Analysis",
    description:
      "Inspect suspicious email content and identify potential phishing and social engineering signals.",
    href: "/platform?type=email",
  },
  {
    number: "04",
    icon: FileSearch,
    title: "File Analysis",
    description:
      "Explore file-based inspection workflows for supported documents and suspicious attachments.",
    href: "/platform?type=file",
  },
];


export default function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}

      <section className="home-hero">

        <div className="hero-background-grid" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">

          <div className="hero-label">
            <span className="live-dot" />
            INTELLIGENT THREAT DETECTION
          </div>

          <h1>
            Don't just click.
            <br />
            <span>Check first.</span>
          </h1>

          <p className="hero-description">
            A smarter approach to phishing and quishing detection.
            Examine suspicious URLs, QR codes, emails and files
            through one unified security experience.
          </p>

          <div className="hero-buttons">
            <Link href="/platform?type=url" className="home-primary-button">
  Explore Scanner
  <ArrowUpRight size={17} />
</Link>

            <Link href="/platform" className="home-secondary-button">
              Discover Platform
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={16} />
              Security-focused
            </span>

            <span>
              <Network size={16} />
              Multi-layer approach
            </span>

            <span>
              <Fingerprint size={16} />
              Research-driven
            </span>
          </div>

        </div>

        {/* HERO VISUAL */}

        <div className="hero-visual">

          <div className="visual-orbit orbit-outer" />
          <div className="visual-orbit orbit-inner" />

          <div className="visual-glow" />

          <div className="visual-shield">
            <ShieldCheck size={76} strokeWidth={1.2} />
            <span>PHISHGUARD</span>
          </div>

          <div className="visual-card visual-card-top">
            <div className="visual-icon">
              <ScanSearch size={19} />
            </div>

            <div>
              <small>ANALYSIS WORKFLOW</small>
              <strong>Multiple input types</strong>
            </div>

            <CheckCircle2 size={17} className="visual-check" />
          </div>

          <div className="visual-card visual-card-bottom">
            <div className="visual-icon">
              <BrainCircuit size={19} />
            </div>

            <div>
              <small>DETECTION RESEARCH</small>
              <strong>Hybrid ML approach</strong>
            </div>

            <span className="visual-indicator" />
          </div>

          <div className="visual-caption">
            <span>SECURITY INTELLIGENCE</span>
            <span>PG / 001</span>
          </div>

        </div>

        <div className="hero-bottom-label">
          <span>BUILT TO MAKE DIGITAL CHECKS MORE INFORMED</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>

      </section>

      {/* INTRODUCTION */}

      <section className="home-intro">

        <div className="home-section-label">
          <span>01</span>
          THE PROBLEM
        </div>

        <div className="intro-content">

          <h2>
            Trust shouldn't
            <br />
            be <span>automatic.</span>
          </h2>

          <div className="intro-text">
            <p>
              Phishing attacks are no longer limited to suspicious
              emails. They can arrive through a website link, a QR
              code, an attachment or an ordinary-looking message.
            </p>

            <p>
              PhishGuard aims to bring these different entry points
              into one place, helping users examine suspicious
              content and understand the signals behind an assessment.
            </p>

            <Link href="/platform" className="text-link">
              Discover how it works
              <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>

      </section>

      {/* CAPABILITIES */}

      <section className="home-capabilities">

        <div className="home-section-label">
          <span>02</span>
          WHAT PHISHGUARD CAN EXAMINE
        </div>

        <div className="capabilities-heading">

          <div>
            <h2>
              One platform.
              <br />
              <span>Multiple layers of inspection.</span>
            </h2>

            <p>
              Different forms of suspicious content.
              One focused analysis experience.
            </p>
          </div>

          <Link href="/platform" className="text-link">
            Explore the platform
            <ArrowUpRight size={16} />
          </Link>

        </div>

        <div className="capability-grid">

          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <article className="home-capability-card" key={item.number}>

                <div className="capability-top">
                  <div className="capability-icon">
                    <Icon size={23} />
                  </div>

                  <span>{item.number}</span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link href={item.href} className="capability-link">
  Explore scanner
  <ChevronRight size={16} />
</Link>
                  

              </article>
            );
          })}

        </div>

      </section>

      {/* TECHNOLOGY */}

      <section className="home-technology">

        <div className="technology-visual">

          <div className="technology-ring ring-one" />
          <div className="technology-ring ring-two" />

          <div className="technology-core">
            <BrainCircuit size={55} />
            <span>ML RESEARCH</span>
          </div>

          <div className="technology-tag tag-one">
            CNN
          </div>

          <div className="technology-tag tag-two">
            XGBOOST
          </div>

        </div>

        <div className="technology-content">

          <div className="home-section-label">
            <span>03</span>
            RESEARCH & TECHNOLOGY
          </div>

          <h2>
            Intelligence
            <br />
            with <span>context.</span>
          </h2>

          <p>
            PhishGuard explores a hybrid CNN and XGBoost machine
            learning approach alongside security indicators and
            multi-layer analysis workflows.
          </p>

          <div className="technology-feature">
            <BrainCircuit size={19} />

            <div>
              <strong>Hybrid ML research</strong>
              <small>CNN and XGBoost experimentation</small>
            </div>
          </div>

          <div className="technology-feature">
            <Fingerprint size={19} />

            <div>
              <strong>Explainability direction</strong>
              <small>Understanding signals behind assessments</small>
            </div>
          </div>

          <div className="technology-feature">
            <Network size={19} />

            <div>
              <strong>Multi-layer analysis</strong>
              <small>Combining different security signals</small>
            </div>
          </div>

          <Link href="/research" className="text-link">
            Explore our research
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </section>

      {/* DASHBOARD PREVIEW */}

      <section className="home-dashboard">

        <div className="dashboard-intro">

          <div className="home-section-label">
            <span>04</span>
            SECURITY OVERVIEW
          </div>

          <h2>
            Your security.
            <br />
            <span>In perspective.</span>
          </h2>

          <p>
            A centralised dashboard designed to organise scan
            history, risk classifications and security activity.
            Real data will appear after backend integration.
          </p>

          <Link href="/dashboard" className="home-primary-button">
            Explore Dashboard
            <ArrowRight size={16} />
          </Link>

        </div>

        <div className="dashboard-preview">

          <div className="dashboard-preview-header">
            <div>
              <span className="dashboard-dot" />
              PHISHGUARD / OVERVIEW
            </div>

            <span className="dashboard-status">
              BACKEND PENDING
            </span>
          </div>

          <div className="dashboard-stat-grid">

            <div className="dashboard-stat">
              <small>TOTAL SCANS</small>
              <strong>—</strong>
              <span>Awaiting records</span>
            </div>

            <div className="dashboard-stat">
              <small>THREATS IDENTIFIED</small>
              <strong>—</strong>
              <span>Awaiting records</span>
            </div>

            <div className="dashboard-stat">
              <small>SAFE CLASSIFICATIONS</small>
              <strong>—</strong>
              <span>Awaiting records</span>
            </div>

          </div>

          <div className="dashboard-empty">

            <Activity size={25} />

            <div>
              <strong>No activity loaded yet</strong>
              <span>
                Your scan history will appear here once
                the backend is connected.
              </span>
            </div>

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="home-final-cta">

        <div className="cta-background-glow" />

        <div className="home-section-label">
          <span>05</span>
          TAKE A CLOSER LOOK
        </div>

        <h2>
          Check before
          <br />
          <span>you trust.</span>
        </h2>

        <p>
          Explore the PhishGuard scanner and its
          developing security analysis workflows.
        </p>

        <Link href="/platform?type=url" className="home-primary-button">
  Explore PhishGuard
  <ArrowUpRight size={17} />
</Link>

        <div className="cta-security-note">
          <LockKeyhole size={14} />
          Security awareness starts with a second look.
        </div>

      </section>

    </main>
  );
}
