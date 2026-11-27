
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  Globe,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

const stats = [
  {
    label: "TOTAL SCANS",
    value: "2,840",
    change: "Illustrative data",
    icon: Activity,
  },
  {
    label: "THREATS IDENTIFIED",
    value: "684",
    change: "Illustrative data",
    icon: ShieldAlert,
  },
  {
    label: "SAFE CLASSIFICATIONS",
    value: "2,156",
    change: "Illustrative data",
    icon: ShieldCheck,
  },
  {
    label: "INPUT CATEGORIES",
    value: "04",
    change: "URL · QR · Email · File",
    icon: Globe,
  },
];

const recentScans = [
  {
    target: "secure-account-check.example",
    type: "URL",
    verdict: "High risk",
    status: "danger",
    time: "Sample record",
  },
  {
    target: "invoice-verification.example",
    type: "Email",
    verdict: "Suspicious",
    status: "warning",
    time: "Sample record",
  },
  {
    target: "company-portal.example",
    type: "URL",
    verdict: "Low risk",
    status: "safe",
    time: "Sample record",
  },
];

export default function ThreatDashboard() {
  return (
    <section className="threat-dashboard-section">
      <div className="dashboard-heading">
        <div>
          <span className="section-label">
            05 / THREAT INTELLIGENCE
          </span>
          <h2>
            Security insights.
            <br />
            <span className="gradient-text">One clear view.</span>
          </h2>
          <p>
            A preview of how PhishGuard organises scan activity,
            risk classifications and security insights.
          </p>
        </div>

        <span className="demo-label">
          <span /> ILLUSTRATIVE PREVIEW
        </span>
      </div>

      <div className="dashboard-panel">
        <div className="dashboard-topbar">
          <div>
            <span className="dashboard-overline">PHISHGUARD / OVERVIEW</span>
            <h3>Security overview</h3>
          </div>
          <span className="dashboard-period">
            <Clock3 size={14} /> Sample dashboard
          </span>
        </div>

        <div className="dashboard-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article className="dashboard-stat" key={stat.label}>
                <div className="stat-top">
                  <span>{stat.label}</span>
                  <Icon size={18} />
                </div>
                <strong>{stat.value}</strong>
                <small>{stat.change}</small>
              </article>
            );
          })}
        </div>

        <div className="dashboard-lower">
          <div className="activity-panel">
            <div className="panel-heading">
              <div>
                <span className="dashboard-overline">SCAN ACTIVITY</span>
                <h4>Recent analysis</h4>
              </div>
              <Activity size={19} />
            </div>

            <div className="scan-table">
              <div className="scan-row scan-header">
                <span>INPUT</span>
                <span>TYPE</span>
                <span>ASSESSMENT</span>
              </div>

              {recentScans.map((scan) => (
                <div className="scan-row" key={scan.target}>
                  <span className="scan-target">{scan.target}</span>
                  <span>{scan.type}</span>
                  <span className={`risk-tag ${scan.status}`}>
                    {scan.verdict}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="risk-panel">
            <span className="dashboard-overline">CLASSIFICATION</span>
            <h4>Risk distribution</h4>

            <div className="risk-chart">
              <div className="risk-chart-ring">
                <div>
                  <strong>2.8k</strong>
                  <span>Sample scans</span>
                </div>
              </div>
            </div>

            <div className="risk-legend">
              <span><i className="legend-safe" /> Safe</span>
              <span><i className="legend-warning" /> Suspicious</span>
              <span><i className="legend-danger" /> High risk</span>
            </div>
          </div>
        </div>

        <div className="dashboard-disclaimer">
          Demonstration interface only. These figures and records are
          illustrative and are not live detection results.
        </div>
      </div>

      <a href="/dashboard" className="dashboard-link">
        Explore dashboard <ArrowUpRight size={17} />
      </a>
    </section>
  );
}
