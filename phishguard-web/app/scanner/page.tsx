
import Link from "next/link";

export default function ScannerPage() {
  return (
    <main className="inner-page">
      <span className="section-label">PHISHGUARD / SCANNER</span>
      <h1>Check before <span className="gradient-text">you trust.</span></h1>
      <p>Analyse suspicious URLs, QR codes, emails and files.</p>
      <p>Scanner interface is being developed. Live detection will be connected to the FastAPI backend later.</p>
      <Link href="/dashboard" className="primary-button">
        View dashboard →
      </Link>
    </main>
  );
}
