import { useNavigate } from "react-router-dom";
import "./HelpAndSupport.css";

const HelpSupport = () => {
  const navigate = useNavigate();

  const helpItems = [
     {
    title: "Enterprise Trust & Compliance",
    icon: "🏢",
    path: "/app/dashboardLayout/enterpriseTrustCompliance",
  },

    { title: "Compliance & Governance", icon: "📜", path: "/app/dashboardLayout/complianceGovernance" },
    { title: "NDA & Legal Assurance", icon: "✍️", path: "/app/dashboardLayout/ndaLegalAssurance" },
    { title: "Audit & Transparency", icon: "🔍", path: "/app/dashboardLayout/auditTransparency" },
    { title: "Data Handling & Retention", icon: "💾", path: "/app/dashboardLayout/dataHandlingRetention" },
    { title: "Trust & Safety", icon: "🛡️", path: "/app/dashboardLayout/trustSafety" },
    { title: "Terms of Service", icon: "📄", path: "/app/dashboardLayout/termsOfService" },

  ];

  const handleClick = (path) => {
    if (path) navigate(path);
  };

  return (
    <div className="help-page">
      <div className="help-header">
        <h2>Help & Supports</h2>
      </div>

      {/* <div className="help-search">
        <input type="text" placeholder="Search..." />
      </div> */}

      <div className="help-list">
        {helpItems.map((item, index) => (
          <div
            key={index}
            className="help-card"
            onClick={() => handleClick(item.path)}
            style={{ cursor: item.path ? "pointer" : "default" }}
          >
            <div className="left">
              <span className="icon">{item.icon}</span>
              <p>{item.title}</p>
            </div>
            <span className="arrow">›</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpSupport;
