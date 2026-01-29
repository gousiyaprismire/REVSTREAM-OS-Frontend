import { useNavigate } from "react-router-dom";
import "./Settings.css";
import DashboardLayout from "./../dashboard/dashboardLayout/DashboardLayout";
import QuickActions from "./../QuickActionSettings/QuickActions";

const Settings = () => {
  const navigate = useNavigate();

  const settingsItems = [
    {
      title: "Permissions Access Controls",
      icon: "🔒",
      path: "/app/dashboardLayout/accessAndControls",
    },
    {
      title: "Notification Settings",
      icon: "🔔",
      path: "/app/dashboardLayout/notificationsSettings",
    },
    {
      title: "Quick Access Settings",
      icon: "⚡",
      path: "/app/DashboardLayout/QuickActions",
    },
    { title: "Billing & Subscriptions", icon: "💳", path: "" },
    {
      title: "Security Settings",
      icon: "🛡️",
      path: "/app/dashboardLayout/security",
    },
    {
      title: "Privacy Policy",
      icon: "✅",
      path: "/app/dashboardLayout/privacyPolicy",
    },
  ];

  const handleClick = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Settings</h2>
      </div>

      <div className="settings-search">
        <input type="text" placeholder="Search..." />
      </div>

      <div className="settings-list">
        {settingsItems.map((item, index) => (
          <div
            key={index}
            className="settings-card"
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

export default Settings;
