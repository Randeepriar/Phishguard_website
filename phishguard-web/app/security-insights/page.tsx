
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Link2,
  QrCode,
  Mail,
  MessageSquare,
  Brain,
  LockKeyhole,
  Eye,
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Fingerprint,
  Smartphone,
  Globe,
  ShieldAlert,
  BookOpen,
  BadgeCheck,
  CircleHelp,
  CopyCheck,
} from "lucide-react";

const phishingTechniques = [
  {
    icon: Mail,
    number: "01",
    title: "Email phishing",
    description:
      "Attackers send deceptive emails impersonating banks, companies or trusted organisations to steal credentials or financial information.",
    signs: [
      "Unexpected requests for personal information",
      "Sender addresses that imitate legitimate organisations",
      "Suspicious links or attachments",
      "Urgent warnings about account suspension",
    ],
    example:
      "Your bank account will be blocked today. Verify your details immediately using the link below.",
  },
  {
    icon: Fingerprint,
    number: "02",
    title: "Spear phishing",
    description:
      "A targeted phishing attack customised for a particular person or organisation. Attackers may use publicly available information to make messages convincing.",
    signs: [
      "Messages referring to your actual role or workplace",
      "Unexpected requests from familiar contacts",
      "Unusual requests involving confidential information",
      "Requests that bypass normal verification procedures",
    ],
    example:
      "Hello, I noticed you are working on the finance project. Please review this confidential document before today's meeting.",
  },
  {
    icon: Globe,
    number: "03",
    title: "Website spoofing",
    description:
      "Fraudulent websites imitate trusted websites to trick users into entering passwords, banking information or personal details.",
    signs: [
      "Lookalike domain names",
      "Misspelled brand names",
      "Unexpected login pages",
      "Unusual website addresses",
    ],
    example:
      "A fraudulent website uses a domain that looks almost identical to the official website of a popular bank.",
  },
  {
    icon: MessageSquare,
    number: "04",
    title: "Smishing",
    description:
      "SMS-based phishing attacks that use fake delivery notifications, banking alerts, account warnings or reward messages.",
    signs: [
      "Unexpected parcel delivery notifications",
      "Requests to pay small additional fees",
      "Unknown shortened links",
      "Messages asking for OTPs or account details",
    ],
    example:
      "Your parcel is on hold. Pay a small redelivery fee using this link to receive your package.",
  },
  {
    icon: CopyCheck,
    number: "05",
    title: "Clone phishing",
    description:
      "Attackers copy a legitimate message and replace its original link or attachment with a malicious one.",
    signs: [
      "Unexpected replacement links",
      "Messages resembling previous genuine emails",
      "Attachments that were not previously expected",
      "Requests to sign in again through a new link",
    ],
    example:
      "A message appears to be a familiar document-sharing notification but redirects you to a fraudulent login page.",
  },
  {
    icon: ShieldAlert,
    number: "06",
    title: "Business Email Compromise",
    description:
      "Attackers impersonate executives, employees or vendors to manipulate organisations into transferring funds or revealing sensitive information.",
    signs: [
      "Unexpected payment changes",
      "Requests for confidential financial information",
      "Unusual urgency from supposed executives",
      "Requests to bypass approval procedures",
    ],
    example:
      "A supposed company director asks an employee to urgently transfer money to a new vendor account.",
  },
];

const socialEngineering = [
  {
    icon: Clock,
    title: "Urgency",
    description:
      "Attackers create time pressure so victims act before verifying a request.",
    example: "Your account will be permanently suspended in 10 minutes.",
  },
  {
    icon: AlertTriangle,
    title: "Fear",
    description:
      "Threats of financial loss, legal action or account closure encourage impulsive decisions.",
    example: "Suspicious activity detected. Your funds are at risk.",
  },
  {
    icon: BadgeCheck,
    title: "Authority",
    description:
      "Attackers impersonate banks, police officers, government agencies or company executives.",
    example: "This is an official verification request from your bank.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "Unexpected information, attachments or sensational claims tempt people to click.",
    example: "Someone has shared a confidential photograph with you.",
  },
  {
    icon: LockKeyhole,
    title: "Trust exploitation",
    description:
      "Attackers pretend to be friends, family members, colleagues or familiar brands.",
    example: "Hi, I lost my phone. Please send me the verification code.",
  },
  {
    icon: ArrowUpRight,
    title: "Greed and rewards",
    description:
      "Fake prizes, exclusive offers and unrealistic returns encourage victims to share information.",
    example: "Congratulations! You have won a free smartphone.",
  },
];

const qrThreats = [
  {
    title: "Fake payment QR codes",
    description:
      "Fraudsters replace legitimate payment QR codes with their own, potentially redirecting users to deceptive payment pages.",
  },
  {
    title: "Fake delivery QR codes",
    description:
      "Fake parcel notifications ask users to scan a QR code to pay fees or verify delivery information.",
  },
  {
    title: "Public QR code tampering",
    description:
      "Malicious QR stickers may be placed over genuine codes on posters, menus, parking machines or advertisements.",
  },
  {
    title: "Credential-stealing QR codes",
    description:
      "A QR code can open a fraudulent sign-in page designed to collect account credentials.",
  },
];

const securityRecommendations = [
  {
    icon: Globe,
    title: "Verify website addresses",
    description:
      "Check the complete domain name before entering passwords or financial information. A familiar logo does not prove a website is genuine.",
  },
  {
    icon: LockKeyhole,
    title: "Use strong, unique passwords",
    description:
      "Use a password manager and avoid reusing passwords across different services.",
  },
  {
    icon: ShieldCheck,
    title: "Enable multi-factor authentication",
    description:
      "Add another verification layer to important accounts wherever possible.",
  },
  {
    icon: Smartphone,
    title: "Be careful with QR codes",
    description:
      "Preview the destination URL before opening it, especially for unexpected codes in public places.",
  },
  {
    icon: Mail,
    title: "Verify unexpected messages",
    description:
      "Contact the organisation or person using a trusted contact method rather than replying to a suspicious message.",
  },
  {
    icon: Fingerprint,
    title: "Protect sensitive information",
    description:
      "Never disclose passwords, OTPs, PINs or recovery codes to someone contacting you unexpectedly.",
  },
  {
    icon: BookOpen,
    title: "Keep software updated",
    description:
      "Install operating system, browser and application security updates regularly.",
  },
  {
    icon: ShieldAlert,
    title: "Report suspicious activity",
    description:
      "Report phishing messages and compromised accounts to the relevant service provider or authority.",
  },
];

const quizQuestions = [
  {
    question:
      "You receive a message saying your bank account will be blocked in 15 minutes unless you verify your details through a link. What should you do?",
    options: [
      "Click immediately to prevent account suspension",
      "Reply with your account details",
      "Contact your bank through its official app or number",
      "Forward the link to friends",
    ],
    answer: 2,
    explanation:
      "Correct. Urgency is a common social engineering technique. Contact the bank through a verified channel instead of using the supplied link.",
  },
  {
    question:
      "You find a QR code sticker placed over a restaurant's original payment QR code. What is the safest action?",
    options: [
      "Scan it because it is displayed at the restaurant",
      "Verify the QR code with restaurant staff",
      "Enter your banking details after scanning",
      "Assume all payment QR codes are safe",
    ],
    answer: 1,
    explanation:
      "Correct. QR code stickers can be replaced by attackers. Verify the payment destination with the business before proceeding.",
  },
  {
    question:
      "An email from a familiar-looking address requests your OTP to verify your identity. What should you do?",
    options: [
      "Share the OTP if the logo looks genuine",
      "Share only the first half",
      "Never disclose the OTP and verify the sender independently",
      "Reply asking why they need it",
    ],
    answer: 2,
    explanation:
      "Correct. OTPs should not be shared with other people. A legitimate-looking email does not establish that the request is genuine.",
  },
];

function Clock({ size = 22 }: { size?: number }) {
  return <Eye size={size} />;
}

export default function SecurityInsightsPage() {
  const [expandedTechnique, setExpandedTechnique] = useState<number | null>(0);
  const [expandedQR, setExpandedQR] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);
  const [checkedSafety, setCheckedSafety] = useState<number[]>([]);

  function toggleSafety(index: number) {
    setCheckedSafety((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  const quizScore = quizQuestions.filter(
    (question, index) => quizAnswers[index] === question.answer
  ).length;

  return (
    <main className="inner-page security-insights-page">

      {/* HERO */}
      <section className="si-hero">
        <div className="si-hero-copy">
          <span className="section-label">
            PHISHGUARD / SECURITY KNOWLEDGE CENTRE
          </span>

          <h1>
            Stay aware.
            <br />
            <span className="gradient-text">Stay protected.</span>
          </h1>

          <p>
            Understand how cybercriminals operate, recognise deceptive
            techniques and learn practical ways to protect yourself in
            an increasingly connected world.
          </p>

          <div className="si-hero-actions">
            <a href="#phishing-techniques" className="si-primary-button">
              Explore security topics <ArrowRight size={17} />
            </a>
            <a href="#security-quiz" className="si-secondary-button">
              Test your knowledge <Brain size={17} />
            </a>
          </div>
        </div>

        <div className="si-hero-visual">
          <div className="si-hero-orbit si-orbit-a" />
          <div className="si-hero-orbit si-orbit-b" />
          <div className="si-hero-shield">
            <ShieldCheck size={65} strokeWidth={1.25} />
          </div>
          <span className="si-floating-label si-float-a">AWARENESS</span>
          <span className="si-floating-label si-float-b">PREVENTION</span>
          <span className="si-floating-label si-float-c">PROTECTION</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="si-introduction">
        <div>
          <span className="si-eyebrow">UNDERSTAND THE DIGITAL THREAT LANDSCAPE</span>
          <h2>
            Cybersecurity begins
            <br />
            with <span className="gradient-text">awareness.</span>
          </h2>
        </div>
        <p>
          Many cyberattacks do not begin with sophisticated hacking.
          They begin with a message, a convincing website, a QR code or
          a simple request that exploits human trust. Understanding these
          techniques is the first step towards recognising and preventing
          digital threats.
        </p>
      </section>

      {/* PHISHING TECHNIQUES */}
      <section className="si-section" id="phishing-techniques">
        <div className="si-section-heading">
          <div>
            <span className="si-eyebrow">01 / COMMON PHISHING TECHNIQUES</span>
            <h2>Know how attackers deceive.</h2>
            <p>
              Learn about common phishing methods, how they work and the
              warning signs you should recognise.
            </p>
          </div>
        </div>

        <div className="si-technique-list">
          {phishingTechniques.map((technique, index) => {
            const Icon = technique.icon;
            const isOpen = expandedTechnique === index;

            return (
              <article className="si-technique-card" key={technique.title}>
                <button
                  type="button"
                  className="si-technique-header"
                  onClick={() =>
                    setExpandedTechnique(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                >
                  <div className="si-technique-icon">
                    <Icon size={23} />
                  </div>
                  <span className="si-technique-number">
                    {technique.number}
                  </span>
                  <div className="si-technique-title">
                    <h3>{technique.title}</h3>
                    <p>{technique.description}</p>
                  </div>
                  {isOpen ? <ChevronUp size={19} /> : <ChevronDown size={19} />}
                </button>

                {isOpen && (
                  <div className="si-technique-details">
                    <div>
                      <span className="si-detail-label">WARNING SIGNS</span>
                      {technique.signs.map((sign) => (
                        <div className="si-detail-item" key={sign}>
                          <AlertTriangle size={15} />
                          {sign}
                        </div>
                      ))}
                    </div>

                    <div className="si-example-box">
                      <span>ILLUSTRATIVE EXAMPLE</span>
                      <p>"{technique.example}"</p>
                      <small>
                        This is an educational example, not a real phishing
                        message.
                      </small>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* QUISHING */}
      <section className="si-section si-qr-section" id="quishing">
        <div className="si-qr-intro">
          <div>
            <span className="si-eyebrow">02 / QUISHING AWARENESS</span>
            <h2>
              A QR code can hide
              <br />
              <span className="gradient-text">more than you think.</span>
            </h2>
            <p>
              Quishing, or QR-code phishing, uses malicious QR codes to
              redirect people to fraudulent websites, credential-harvesting
              pages or other deceptive destinations.
            </p>
          </div>

          <div className="si-qr-symbol">
            <QrCode size={95} strokeWidth={1.1} />
            <span>SCAN WITH CAUTION</span>
          </div>
        </div>

        <div className="si-qr-grid">
          {qrThreats.map((item, index) => (
            <article className="si-qr-card" key={item.title}>
              <button
                type="button"
                onClick={() => setExpandedQR(expandedQR === index ? null : index)}
                aria-expanded={expandedQR === index}
              >
                <span>0{index + 1}</span>
                <strong>{item.title}</strong>
                {expandedQR === index ? (
                  <ChevronUp size={17} />
                ) : (
                  <ChevronDown size={17} />
                )}
              </button>
              {expandedQR === index && <p>{item.description}</p>}
            </article>
          ))}
        </div>

        <div className="si-qr-advice">
          <ShieldCheck size={24} />
          <div>
            <strong>Before opening a QR destination</strong>
            <p>
              Preview the destination URL, verify the source of the code
              and avoid entering sensitive information on an unexpected page.
              PhishGuard's QR scanner is designed to extract and analyse
              supported QR destinations.
            </p>
            <Link href="/scanner">
              Explore the PhishGuard scanner <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* SOCIAL ENGINEERING */}
      <section className="si-section" id="social-engineering">
        <div className="si-section-heading">
          <div>
            <span className="si-eyebrow">03 / SOCIAL ENGINEERING</span>
            <h2>Understand the psychology behind attacks.</h2>
            <p>
              Social engineering manipulates human behaviour to obtain
              information, money or access.
            </p>
          </div>
        </div>

        <div className="si-social-grid">
          {socialEngineering.map((item) => {
            const Icon = item.icon;

            return (
              <article className="si-social-card" key={item.title}>
                <div className="si-social-icon">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="si-social-example">
                  <span>EXAMPLE</span>
                  <p>"{item.example}"</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECURITY RECOMMENDATIONS */}
      <section className="si-section si-recommendations" id="security-recommendations">
        <div className="si-section-heading">
          <div>
            <span className="si-eyebrow">04 / SECURITY RECOMMENDATIONS</span>
            <h2>Build safer digital habits.</h2>
            <p>
              Practical steps that help protect your accounts, devices
              and personal information.
            </p>
          </div>
        </div>

        <div className="si-recommendation-grid">
          {securityRecommendations.map((item) => {
            const Icon = item.icon;

            return (
              <article className="si-recommendation-card" key={item.title}>
                <div><Icon size={21} /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE CHECKLIST */}
      <section className="si-checklist-section">
        <div>
          <span className="si-eyebrow">YOUR PERSONAL SECURITY CHECKLIST</span>
          <h2>How secure are your habits?</h2>
          <p>
            Review these everyday security practices and mark the ones
            you already follow.
          </p>
        </div>

        <div className="si-checklist">
          {[
            "I use unique passwords for important accounts.",
            "I have enabled multi-factor authentication.",
            "I verify website domains before logging in.",
            "I never share OTPs or recovery codes.",
            "I check QR destinations before opening them.",
            "I verify unexpected payment requests independently.",
            "I keep my devices and applications updated.",
          ].map((item, index) => (
            <label className="si-checklist-item" key={item}>
              <input
                type="checkbox"
                checked={checkedSafety.includes(index)}
                onChange={() => toggleSafety(index)}
              />
              <span>{item}</span>
            </label>
          ))}

          <div className="si-checklist-progress">
            <div>
              <span>Practices reviewed</span>
              <strong>{checkedSafety.length} / 7</strong>
            </div>
            <div className="si-progress-track">
              <div
                style={{ width: `${(checkedSafety.length / 7) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* QUIZ */}
      <section className="si-quiz-section" id="security-quiz">
        <div className="si-quiz-heading">
          <span className="si-eyebrow">TEST YOUR KNOWLEDGE</span>
          <h2>Would you recognise a phishing attempt?</h2>
          <p>
            Try these short scenarios to see how well you can identify
            common digital threats.
          </p>
        </div>

        <div className="si-quiz">
          {quizQuestions.map((question, index) => (
            <div className="si-question" key={index}>
              <span>QUESTION 0{index + 1}</span>
              <h3>{question.question}</h3>

              <div className="si-quiz-options">
                {question.options.map((option, optionIndex) => {
                  const selected = quizAnswers[index] === optionIndex;
                  const correct = submittedQuiz && optionIndex === question.answer;
                  const wrong =
                    submittedQuiz && selected && optionIndex !== question.answer;

                  return (
                    <button
                      type="button"
                      key={option}
                      disabled={submittedQuiz}
                      onClick={() =>
                        setQuizAnswers((previous) => ({
                          ...previous,
                          [index]: optionIndex,
                        }))
                      }
                      className={[
                        selected ? "selected" : "",
                        correct ? "correct" : "",
                        wrong ? "wrong" : "",
                      ].join(" ")}
                    >
                      <span>{String.fromCharCode(65 + optionIndex)}</span>
                      {option}
                      {correct && <CheckCircle2 size={17} />}
                    </button>
                  );
                })}
              </div>

              {submittedQuiz && (
                <div className="si-quiz-explanation">
                  <Lightbulb size={17} />
                  {question.explanation}
                </div>
              )}
            </div>
          ))}

          {!submittedQuiz ? (
            <button
              type="button"
              className="si-quiz-submit"
              disabled={Object.keys(quizAnswers).length !== quizQuestions.length}
              onClick={() => setSubmittedQuiz(true)}
            >
              Check my answers <ArrowRight size={17} />
            </button>
          ) : (
            <div className="si-quiz-result">
              <CheckCircle2 size={24} />
              <div>
                <strong>You scored {quizScore} out of {quizQuestions.length}</strong>
                <p>
                  {quizScore === 3
                    ? "Excellent! You recognised all three security scenarios."
                    : "Review the explanations and keep learning to strengthen your security awareness."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setSubmittedQuiz(false);
                }}
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="si-final-cta">
        <div className="si-final-icon">
          <ShieldCheck size={30} />
        </div>
        <div>
          <span className="si-eyebrow">CHECK BEFORE YOU TRUST</span>
          <h2>Something looks suspicious?</h2>
          <p>
            Use PhishGuard to analyse supported URLs, QR codes, messages
            and files before interacting with them.
          </p>
        </div>
        <Link href="/scanner" className="si-primary-button">
          Open PhishGuard Scanner <ArrowUpRight size={17} />
        </Link>
      </section>

      <p className="si-disclaimer">
        Security Insights is an educational resource. Examples are
        illustrative and do not represent live threat intelligence or
        guarantee that a website or message is safe.
      </p>
    </main>
  );
}


