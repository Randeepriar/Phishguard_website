
import Link from "next/link";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">

        <div className="footer-brand-block">
          <Link href="/" className="brand">
            <span className="brand-mark">
              <ShieldCheck size={22} />
            </span>
            <span className="brand-word">
              PHISH<span>GUARD</span>
            </span>
          </Link>

          <p>Check before you trust.</p>

          <span className="footer-note">
            A security-focused project exploring phishing
            and quishing detection.
          </span>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">EXPLORE</span>
          <Link href="/">Home</Link>
          <Link href="/platform">Platform</Link>
          <Link href="/scanner">Scanner</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">DISCOVER</span>
          <Link href="/threat-intelligence">
            Threat Intelligence
          </Link>
          <Link href="/research">Research</Link>
          <Link href="/about">About PhishGuard</Link>
        </div>

        <div className="footer-action">
          <span className="footer-kicker">READY TO EXPLORE?</span>

          <p>
            Take a closer look at the security workflows
            being developed with PhishGuard.
          </p>

          <Link href="/scanner">
            Open Scanner <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 PhishGuard</span>
        <span>Built for a safer digital experience.</span>
      </div>
    </footer>
  );
}
