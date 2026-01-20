import { useNavigate } from "react-router-dom";
import "./EnterpriseTrustCompliance.css";

const EnterpriseTrustCompliance = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Compliance & Governance",
      desc: "Corporate governance standards and compliance framework",
      badge: "Certified and Ready",
      color: "blue",
      path: "/app/dashboardLayout/complianceGovernance",
      icon: "📘",
    },
    {
      title: "Terms of Service",
      desc: "Legal clarity between parties and platform usage rules",
      badge: "Required by Legal Teams",
      color: "purple",
      path: "/app/dashboardLayout/termsOfService",
      icon: "📄",
    },
    {
      title: "NDA & Legal Assurance",
      desc: "Legal binding agreements and data protection commitments",
      badge: "Built-in Protection",
      color: "green",
      path: "/app/dashboardLayout/ndaLegalAssurance",
      icon: "✍️",
    },
    {
      title: "Audit & Transparency",
      desc: "Complete traceability and audit logging capabilities",
      badge: "Security Enabled",
      color: "orange",
      path: "/app/dashboardLayout/auditTransparency",
      icon: "🔍",
    },
    {
      title: "Data Handling & Retention",
      desc: "Data storage policies and retention practices",
      badge: "Compliance Friendly",
      color: "gray",
      path: "/app/dashboardLayout/dataRetention",
      icon: "💾",
    },
    {
      title: "Trust & Safety",
      desc: "Verification, abuse prevention, and dispute handling",
      badge: "Recommended",
      color: "cyan",
      path: "/app/dashboardLayout/trustSafety",
      icon: "🛡️",
    },
  ];

  const checklist = [
    "Security",
    "Privacy Policy",
    "Access & Control",
    "Permissions",
    "Help & Support",
    "Compliance & Governance",
    "Terms of Service",
    "NDA & Legal Assurance",
    "Audit & Transparency",
    "Data Handling & Retention",
    "Trust & Safety",
  ];

  return (
    <div className="etc-page">
      {/* Header */}
      <div className="etc-header">
        <div className="etc-head-row">
          <button className="etc-back" onClick={() => navigate(-1)}>
            ←
          </button>
          <h2>Enterprise Trust & Compliance</h2>
        </div>

        <p className="etc-subtitle">
          Comprehensive documentation for enterprise governance, security, and legal compliance.
        </p>

        <div className="etc-strip">
          <span className="etc-strip-text">
            <b>REVSTREAM</b> follows industry-standard data protection and governance practices suitable for enterprise usage.
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="etc-grid">
        {cards.map((c, idx) => (
          <div key={idx} className="etc-card" onClick={() => navigate(c.path)}>
            <div className="etc-card-top">
              <div className={`etc-icon ${c.color}`}>{c.icon}</div>
              <span className="etc-arrow">›</span>
            </div>

            <h3 className="etc-title">{c.title}</h3>
            <p className="etc-desc">{c.desc}</p>

            <div className={`etc-badge ${c.color}`}>{c.badge}</div>
          </div>
        ))}
      </div>

      {/* Checklist */}
      <div className="etc-check">
        <h3 className="etc-check-title">Enterprise-Safe Platform Checklist</h3>

        <div className="etc-check-grid">
          {checklist.map((item, i) => (
            <div key={i} className="etc-check-item">
              <span className="etc-dot" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EnterpriseTrustCompliance;
