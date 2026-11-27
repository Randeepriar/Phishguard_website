
import {
  ShieldCheck,
  Eye,
  Target,
  Code2,
  BrainCircuit,
  Database,
  Network,
  Search,
  Fingerprint,
} from "lucide-react";

const principles = [
  {
    icon: Eye,
    title: "Awareness",
    description:
      "Encourage users to examine suspicious digital content rather than relying on appearance or familiarity.",
  },
  {
    icon: Search,
    title: "Investigation",
    description:
      "Look beyond a URL or message and examine the indicators and characteristics associated with potential threats.",
  },
  {
    icon: Fingerprint,
    title: "Transparency",
    description:
      "Make security assessments easier to interpret by communicating the signals behind a result.",
  },
];

const technologies = [
  "Python",
  "FastAPI",
  "React",
  "Next.js",
  "TypeScript",
  "Scikit-learn",
  "CNN",
  "XGBoost",
];

export default function AboutPage() {
  return (
    <main className="about-profile">

      {/* PAGE INTRODUCTION */}

      <section className="about-profile-header">
        <div className="about-breadcrumb">
          PHISHGUARD <span>/</span> ABOUT THE PROJECT
        </div>

        <div className="about-heading-row">
          <div>
            <span className="about-kicker">PROJECT PROFILE · 2026</span>
            <h1>About PhishGuard</h1>
            <p className="about-lead">
              A cybersecurity project exploring intelligent
              phishing and quishing detection through
              multi-layer analysis and machine learning research.
            </p>
          </div>

          <div className="about-identity-mark">
            <ShieldCheck size={43} strokeWidth={1.3} />
            <span>PG / 001</span>
          </div>
        </div>

        <div className="about-meta">
          <div>
            <span>DOMAIN</span>
            <strong>Cybersecurity</strong>
          </div>
          <div>
            <span>FOCUS</span>
            <strong>Phishing & Quishing</strong>
          </div>
          <div>
            <span>PROJECT TYPE</span>
            <strong>Research & Development</strong>
          </div>
        </div>
      </section>

      {/* PROJECT BACKGROUND */}

      <section className="about-profile-section">
        <div className="about-section-index">
          <span>01</span>
          BACKGROUND
        </div>

        <div className="about-section-body">
          <h2>
            Understanding the problem
            <span className="about-heading-period">.</span>
          </h2>

          <div className="about-two-column">
            <p>
              Phishing is a form of digital deception in which
              attackers attempt to trick people into revealing
              sensitive information, visiting malicious websites
              or interacting with harmful content.
            </p>

            <p>
              These attempts can arrive through website links,
              QR codes, emails, messages and file attachments.
              Their appearance can be convincing, making it
              difficult to judge their safety at a glance.
            </p>
          </div>

          <div className="about-statement">
            <span>THE CENTRAL PROBLEM</span>
            <p>
              How can different forms of suspicious digital
              content be examined through one understandable
              security analysis experience?
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT THE PROJECT */}

      <section className="about-profile-section">
        <div className="about-section-index">
          <span>02</span>
          THE PROJECT
        </div>

        <div className="about-section-body">
          <h2>
            What is PhishGuard?
            <span className="about-heading-period">.</span>
          </h2>

          <p className="about-wide-copy">
            PhishGuard is being developed as a unified platform
            for examining suspicious digital content. Its
            direction brings together multiple input types,
            security indicators and machine learning research
            within a single application.
          </p>

          <div className="about-capability-list">
            <div>
              <span className="about-capability-number">01</span>
              <div>
                <strong>URL inspection</strong>
                <p>Examination of suspicious links and domain characteristics.</p>
              </div>
            </div>

            <div>
              <span className="about-capability-number">02</span>
              <div>
                <strong>QR code inspection</strong>
                <p>Decoding QR destinations and examining potentially unsafe links.</p>
              </div>
            </div>

            <div>
              <span className="about-capability-number">03</span>
              <div>
                <strong>Email and message analysis</strong>
                <p>Identifying content and language patterns associated with phishing.</p>
              </div>
            </div>

            <div>
              <span className="about-capability-number">04</span>
              <div>
                <strong>File analysis</strong>
                <p>Exploring supported document and attachment inspection workflows.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}

      <section className="about-profile-section about-mission-section">
        <div className="about-section-index">
          <span>03</span>
          PURPOSE
        </div>

        <div className="about-section-body">
          <h2>
            Mission & objectives
            <span className="about-heading-period">.</span>
          </h2>

          <p className="about-wide-copy">
            The objective is to make suspicious-content
            examination more accessible while exploring
            practical approaches to phishing detection.
          </p>

          <div className="about-principle-grid">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title}>
                  <Icon size={23} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNICAL APPROACH */}

      <section className="about-profile-section">
        <div className="about-section-index">
          <span>04</span>
          DEVELOPMENT
        </div>

        <div className="about-section-body">
          <h2>
            Research meets engineering
            <span className="about-heading-period">.</span>
          </h2>

          <p className="about-wide-copy">
            PhishGuard combines application development,
            backend engineering and cybersecurity research.
            The project explores how detection methods can
            work together and how their findings can be
            communicated to users.
          </p>

          <div className="about-research-panel">
            <div className="about-research-heading">
              <BrainCircuit size={24} />
              <div>
                <span>ML RESEARCH DIRECTION</span>
                <h3>Hybrid CNN + XGBoost</h3>
              </div>
            </div>

            <p>
              The research explores a hybrid approach combining
              convolutional neural networks and XGBoost for
              phishing classification. Dataset preparation,
              feature analysis and model evaluation are important
              parts of this work.
            </p>

            <div className="about-research-tags">
              <span>CNN</span>
              <span>XGBoost</span>
              <span>Feature analysis</span>
              <span>Model evaluation</span>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}

      <section className="about-profile-section">
        <div className="about-section-index">
          <span>05</span>
          TECHNOLOGY
        </div>

        <div className="about-section-body">
          <h2>
            The technology behind it
            <span className="about-heading-period">.</span>
          </h2>

          <div className="about-tech-grid">
            <article>
              <Code2 size={23} />
              <h3>Application development</h3>
              <p>React, Next.js and TypeScript.</p>
            </article>

            <article>
              <Network size={23} />
              <h3>Backend engineering</h3>
              <p>Python and FastAPI.</p>
            </article>

            <article>
              <Database size={23} />
              <h3>Machine learning</h3>
              <p>Scikit-learn, CNN and XGBoost.</p>
            </article>
          </div>

          <div className="about-tech-stack">
            {technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING */}

      <footer className="about-profile-ending">
        <ShieldCheck size={25} />
        <div>
          <strong>PHISHGUARD</strong>
          <span>Check before you trust.</span>
        </div>
        <span className="about-ending-code">PROJECT / 001</span>
      </footer>

    </main>
  );
}
