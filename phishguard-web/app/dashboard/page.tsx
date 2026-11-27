
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  ScanSearch,
  Globe,
  QrCode,
  Mail,
  FileSearch,
  ArrowUpRight,
} from "lucide-react";

const metrics = [
  { label: "Total scans", value: "—", icon: Activity },
  { label: "Threats detected", value: "—", icon: ShieldAlert },
  { label: "Safe classifications", value: "—", icon: ShieldCheck },
  { label: "Detection categories", value: "4", icon: ScanSearch },
];

const categories = [
  { name: "URL analysis", icon: Globe },
  { name: "QR code security", icon: QrCode },
  { name: "Email analysis", icon: Mail },
  { name: "File inspection", icon: FileSearch },
];

export default function DashboardPage() {
  return (
    <main className="inner-page dashboard-page">
      <span className="section-label">
        PHISHGUARD / SECURITY OVERVIEW
      </span>

      <div className="page-heading">
        <div>
          <h1>
            Your security.
            <br />
            <span className="gradient-text">One clear view.</span>
          </h1>
          <p>
            Monitor scan activity, detection results and
            security insights from one place.
          </p>
        </div>

        <span className="connection-status">
          <i /> Awaiting backend connection
        </span>
      </div>

      {/* OVERVIEW METRICS */}
      <section className="dashboard-metrics">
        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <article className="dashboard-stat" key={item.label}>
              <div className="stat-top">
                <span>{item.label}</span>
                <Icon size={20} />
              </div>
              <strong>{item.value}</strong>
              <small>Live data will appear after integration</small>
            </article>
          );
        })}
      </section>

      {/* ANALYTICS AND CATEGORIES */}
      <div className="dashboard-main-grid">
        <section className="dashboard-card">
          <div className="dashboard-card-heading">
            <div>
              <span className="dashboard-overline">ANALYTICS</span>
              <h2>Threat distribution</h2>
            </div>
            <Activity size={20} />
          </div>

          <div className="empty-analytics">
            <ShieldCheck size={42} />
            <h3>Awaiting scan data</h3>
            <p>
              Threat distribution will be calculated from
              actual PhishGuard detection records once the
              backend is connected.
            </p>
          </div>
        </section>

        <section className="dashboard-card">
          <span className="dashboard-overline">DETECTION ENGINE</span>
          <h2>Analysis categories</h2>

          <div className="dashboard-category-list">
            {categories.map((item) => {
              const Icon = item.icon;

              return (
                <div className="dashboard-category" key={item.name}>
                  <Icon size={19} />
                  <span>{item.name}</span>
                  <ArrowUpRight size={15} />
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* RECENT SCANS */}
      <section className="dashboard-card recent-scans">
        <div className="dashboard-card-heading">
          <div>
            <span className="dashboard-overline">ACTIVITY</span>
            <h2>Recent scans</h2>
          </div>
          <span className="connection-status">
            No records loaded
          </span>
        </div>

        <div className="empty-analytics">
          <ScanSearch size={35} />
          <h3>No scan history yet</h3>
          <p>
            Your actual scan records will appear here once
            the backend and storage are connected.
          </p>
        </div>
      </section>
    </main>
  );
}
