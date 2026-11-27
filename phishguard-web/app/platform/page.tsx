
"use client";

import { useState, type ChangeEvent } from "react";
import {
  Globe,
  QrCode,
  Mail,
  FileSearch,
  ShieldCheck,
  ShieldAlert,
  Upload,
  Link2,
  ScanSearch,
  LockKeyhole,
  AlertCircle,
  ArrowRight,
  X,
  FileText,
  Activity,
  Info,
} from "lucide-react";

type AnalysisMode = "url" | "qr" | "email" | "file";

const modes = [
  {
    id: "url" as const,
    title: "URL Scanner",
    description: "Analyse suspicious website links and domains.",
    icon: Globe,
  },
  {
    id: "qr" as const,
    title: "QR Scanner",
    description: "Inspect QR codes for potentially malicious destinations.",
    icon: QrCode,
  },
  {
    id: "email" as const,
    title: "Email Scanner",
    description: "Examine suspicious emails and message content.",
    icon: Mail,
  },
  {
    id: "file" as const,
    title: "File Scanner",
    description: "Inspect supported documents and uploaded files.",
    icon: FileSearch,
  },
];

export default function PlatformPage() {

const [mode, setMode] = useState<AnalysisMode>(() => {
  if (typeof window === "undefined") return "url";

  const requestedMode = new URLSearchParams(window.location.search).get("type");

  if (
    requestedMode === "url" ||
    requestedMode === "qr" ||
    requestedMode === "email" ||
    requestedMode === "file"
  ) {
    return requestedMode;
  }

  return "url";
});
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [notice, setNotice] = useState("");

  const activeMode = modes.find((item) => item.id === mode)!;
  const ActiveIcon = activeMode.icon;

  function changeMode(nextMode: AnalysisMode) {
    setMode(nextMode);
    setNotice("");
  }

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    setFile(event.target.files?.[0] ?? null);
    setNotice("");
  }

  function handleAnalyze() {
    // Backend integration will be added here.
    setNotice(
      "Your input is ready. Connect the FastAPI analysis endpoint to perform a real scan."
    );
  }

  const canSubmit =
    mode === "url"
      ? url.trim().length > 0
      : mode === "email"
        ? email.trim().length > 0
        : file !== null;

  return (
    <main className="inner-page platform-page">

      {/* PAGE INTRODUCTION */}
      <section className="platform-hero">
        <span className="section-label">
          PHISHGUARD / ANALYSIS CENTRE
        </span>

        <h1>
          Check before
          <br />
          <span className="gradient-text">you trust.</span>
        </h1>

        <p>
          One place to analyse suspicious URLs, QR codes, emails
          and files. Understand potential threats before interacting
          with unfamiliar digital content.
        </p>

        <div className="platform-trust">
          <span><ShieldCheck size={16} /> Multi-layer analysis</span>
          <span><LockKeyhole size={16} /> Security-focused workflows</span>
          <span><Activity size={16} /> Unified risk assessment</span>
        </div>
      </section>

      {/* ANALYSIS WORKSPACE */}
      <section className="platform-workspace">

        <div className="platform-heading">
          <div>
            <span className="platform-label">01 / ANALYSIS WORKSPACE</span>
            <h2>What would you like to analyse?</h2>
            <p>Select an analysis type to get started.</p>
          </div>
          <ScanSearch size={28} />
        </div>

        {/* ANALYSIS TABS */}
        <div className="platform-tabs">
          {modes.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                onClick={() => changeMode(item.id)}
                className={`platform-tab ${mode === item.id ? "active" : ""}`}
              >
                <Icon size={20} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* INPUT AREA */}
        <div className="platform-input-area">

          <div className="platform-input-title">
            <div className="platform-selected-icon">
              <ActiveIcon size={24} />
            </div>
            <div>
              <h3>{activeMode.title}</h3>
              <p>{activeMode.description}</p>
            </div>
          </div>

          {mode === "url" && (
            <div className="platform-field">
              <label htmlFor="url-input">Enter website URL</label>
              <div className="platform-url-field">
                <Link2 size={19} />
                <input
                  id="url-input"
                  type="url"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(event) => {
                    setUrl(event.target.value);
                    setNotice("");
                  }}
                />
                {url && (
                  <button
                    type="button"
                    onClick={() => setUrl("")}
                    aria-label="Clear URL"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
              <small>Enter the complete URL you want to inspect.</small>
            </div>
          )}

          {mode === "qr" && (
            <div className="platform-field">
              <label>Upload QR code image</label>
              <label className="platform-dropzone">
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFile}
                />
                <QrCode size={34} />
                <strong>
                  {file ? file.name : "Choose a QR code image"}
                </strong>
                <span>PNG, JPG or WEBP</span>
                <span className="platform-upload-action">
                  <Upload size={15} /> Browse files
                </span>
              </label>
            </div>
          )}

          {mode === "email" && (
            <div className="platform-field">
              <label htmlFor="email-input">Paste suspicious email or message</label>
              <textarea
                id="email-input"
                rows={8}
                placeholder="Paste the email content, sender information or suspicious message here..."
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setNotice("");
                }}
              />
              <small>
                Include the message text and suspicious links if available.
              </small>
            </div>
          )}

          {mode === "file" && (
            <div className="platform-field">
              <label>Upload a supported file</label>
              <label className="platform-dropzone">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                  onChange={handleFile}
                />
                <FileText size={34} />
                <strong>
                  {file ? file.name : "Choose a document or file"}
                </strong>
                <span>PDF, DOC, DOCX, TXT and image files</span>
                <span className="platform-upload-action">
                  <Upload size={15} /> Browse files
                </span>
              </label>
            </div>
          )}

          {file && (mode === "qr" || mode === "file") && (
            <div className="platform-selected-file">
              <FileText size={18} />
              <span>{file.name}</span>
              <button
                type="button"
                onClick={() => setFile(null)}
                aria-label="Remove file"
              >
                <X size={17} />
              </button>
            </div>
          )}

          <div className="platform-submit">
            <div className="platform-security-note">
              <Info size={17} />
              <span>
                Never submit passwords, OTPs or private account credentials.
              </span>
            </div>

            <button
              type="button"
              className="platform-analyze-button"
              disabled={!canSubmit}
              onClick={handleAnalyze}
            >
              Prepare analysis <ArrowRight size={17} />
            </button>
          </div>

          {notice && (
            <div className="platform-notice">
              <AlertCircle size={18} />
              <p>{notice}</p>
            </div>
          )}
        </div>
      </section>

      {/* ANALYSIS PIPELINE */}
      <section className="platform-section">
        <span className="platform-label">02 / DETECTION WORKFLOW</span>
        <h2>How PhishGuard analyses content.</h2>
        <p className="platform-section-description">
          Different input types follow their respective analysis workflows
          and contribute to an understandable security assessment.
        </p>

        <div className="platform-pipeline">
          <article>
            <span>01</span>
            <ScanSearch size={23} />
            <h3>Input processing</h3>
            <p>Receive and process the submitted URL, QR code, email or file.</p>
          </article>

          <article>
            <span>02</span>
            <Activity size={23} />
            <h3>Feature analysis</h3>
            <p>Examine available indicators and relevant content features.</p>
          </article>

          <article>
            <span>03</span>
            <ShieldAlert size={23} />
            <h3>Risk assessment</h3>
            <p>Evaluate the available evidence and generate an assessment.</p>
          </article>

          <article>
            <span>04</span>
            <ShieldCheck size={23} />
            <h3>Results</h3>
            <p>Present findings, explanations and recommended actions.</p>
          </article>
        </div>
      </section>

      {/* RESULTS CAPABILITIES */}
      <section className="platform-results-section">
        <div>
          <span className="platform-label">03 / UNDERSTAND YOUR RESULTS</span>
          <h2>
            Not just a verdict.
            <br />
            <span className="gradient-text">Understand why.</span>
          </h2>
          <p>
            The planned results experience will help users understand
            what was analysed, which indicators were found and what
            actions they should consider.
          </p>
        </div>

        <div className="platform-results-list">
          <div>
            <ShieldCheck size={21} />
            <span>
              <strong>Unified risk assessment</strong>
              <small>Risk classification and supporting findings.</small>
            </span>
          </div>

          <div>
            <ScanSearch size={21} />
            <span>
              <strong>Technical evidence</strong>
              <small>Relevant indicators identified during analysis.</small>
            </span>
          </div>

          <div>
            <Activity size={21} />
            <span>
              <strong>Explainable results</strong>
              <small>Explanations from supported detection workflows.</small>
            </span>
          </div>

          <div>
            <FileSearch size={21} />
            <span>
              <strong>Security reports</strong>
              <small>Structured findings for later review.</small>
            </span>
          </div>
        </div>
      </section>

      {/* IMPORTANT STATUS */}
      <div className="platform-development-note">
        <Info size={19} />
        <div>
          <strong>Frontend development stage</strong>
          <p>
            The analysis interfaces are being built first. Actual detection,
            model inference, risk scores, scan history and reports will be
            enabled when the corresponding FastAPI backend workflows are
            connected and tested.
          </p>
        </div>
      </div>

    </main>
  );
}
