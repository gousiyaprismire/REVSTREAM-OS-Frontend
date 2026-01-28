import "./NotificationsSettings.css";
import { useNavigate } from "react-router-dom";
import {
  FiBell,
  FiShield,
  FiClock,
  FiCreditCard,
  FiActivity,
} from "react-icons/fi";

const NotificationsSettings = () => {
  const navigate = useNavigate();

  return (
    <div className="noti-wrapper">
      <div className="noti-scroll">

        {/* HEADER */}
        <section className="noti-header">
          <div className="noti-header-row">
            <span
              className="noti-back"
              onClick={() => navigate(-1)}
            >
              ‹
            </span>
            <h1>Notifications</h1>
          </div>

          <p>
            This platform is built with security as a foundation, not as an afterthought.
          </p>
        </section>

        {/* GENERAL */}
        <section className="noti-card">
          <div className="noti-row">
            <div className="noti-left">
              <FiBell />
              <div>
                <h4>General</h4>
                <span>All Notifications</span>
              </div>
            </div>
            <label className="noti-switch">
              <input type="checkbox" defaultChecked />
              <span />
            </label>
          </div>
        </section>

        {/* GENERAL PREFERENCES */}
        <section className="noti-card">
          <div className="noti-title">
            <FiBell /> General Preferences
          </div>

          <p className="noti-desc">
            Control the noise level globally. Set up do-not-disturb times and
            choose your notification frequency.
          </p>

          <span className="noti-subtitle">Notification Frequency</span>

          <div className="noti-pill-group">
            <button className="active">Real Time</button>
            <button>Hourly digest</button>
            <button>Daily summary</button>
          </div>
        </section>

        {/* DO NOT DISTURB */}
        <section className="noti-card">
          <div className="noti-row">
            <div className="noti-left">
              <FiClock />
              <div>
                <h4>Do Not Disturb</h4>
                <span>Mute notifications during specific times</span>
              </div>
            </div>

            <label className="noti-switch">
              <input type="checkbox" defaultChecked />
              <span />
            </label>
          </div>

          <div className="noti-time-grid">
            <div>
              <label>From</label>
              <input type="text" value="10 : 00 am" readOnly />
            </div>

            <div>
              <label>To</label>
              <input type="text" value="10 : 00 pm" readOnly />
            </div>

            <div className="noti-checkbox">
              <input type="checkbox" defaultChecked />
              <span>Daily summary</span>
            </div>
          </div>
        </section>

        {/* TIMEZONE */}
        <section className="noti-card">
          <div className="noti-title">
            <FiClock /> Timezone Selection
          </div>

          <p className="noti-desc">
            Because global teams exist. All times will be shown in your selected timezone.
          </p>

          <select className="noti-select">
            <option>UTC+00:00 London, Dublin</option>
          </select>
        </section>

        {/* SECURITY */}
        <section className="noti-card">
          <div className="noti-title-row">
            <div className="noti-title">
              <FiShield /> Security & Authentication
            </div>
            <span className="noti-tags">In app &nbsp; Push</span>
          </div>

          <div className="noti-toggle-row">
            <div>
              <h5>Login from new device or browser</h5>
              <p>Get alerted when someone logs into your account from an unrecognized device</p>
            </div>
            <label className="noti-switch">
              <input type="checkbox" defaultChecked />
              <span />
            </label>
          </div>

          <div className="noti-toggle-row">
            <div>
              <h5>Password or 2FA changes</h5>
              <p>Notifications when your authentication settings are modified</p>
            </div>
            <label className="noti-switch">
              <input type="checkbox" defaultChecked />
              <span />
            </label>
          </div>

          <div className="noti-toggle-row">
            <div>
              <h5>Organization security settings (Admin only)</h5>
              <p>Changes to team-wide security policies and permissions</p>
            </div>
            <label className="noti-switch">
              <input type="checkbox" defaultChecked />
              <span />
            </label>
          </div>
        </section>

        {/* BILLING */}
        <section className="noti-card">
  <div className="noti-title-row">
    <div className="noti-title">
      <FiCreditCard /> Billing & Account
    </div>
    <span className="noti-tags">In app &nbsp; Push</span>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>Invoice ready & payment receipts</h5>
      <p>Receive copies of invoices and payment confirmations</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>Failed charges & credit expiration</h5>
      <p>Alerts about payment issues and expiring account credits</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>Plan changes & renewal reminders</h5>
      <p>Notifications about subscription changes and upcoming renewals</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>
</section>

       {/* PROJECT ACTIVITY */}
<section className="noti-card">
  <div className="noti-title-row">
    <div className="noti-title">
      <FiActivity /> Project Activity
    </div>
    <span className="noti-tags">In app &nbsp; Push</span>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>A task is assigned to me</h5>
      <p>Notifications when you're assigned a new task or responsibility</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>A task I created is completed</h5>
      <p>Updates when tasks you created are marked as complete</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>

  <div className="noti-toggle-row">
    <div>
      <h5>Project changes & renewal remindres</h5>
      <p>Notifications about important updates and changes within a project</p>
    </div>
    <label className="noti-switch">
      <input type="checkbox" defaultChecked />
      <span />
    </label>
  </div>
</section>


      </div>
    </div>
  );
};

export default NotificationsSettings;
