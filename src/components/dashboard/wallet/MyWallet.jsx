import React, { useState } from "react";
import "./MyWallet.css";

export default function MyWallet() {
  const [wallet] = useState({
    total: 20000,
    today: 20000,
    week: 20000,
    month: 20000,
    live: 20000,
    available: 20000,
    pending: 1500,
    lifetime: 1500,
  });

  const [activities] = useState([
    {
      title: "Payment from client A",
      time: "2 Min ago",
      amount: "₹ 20,000",
      status: "Completed",
    },
    {
      title: "Bank transfer - Account no",
      time: "1 hour ago",
      amount: "₹ 20,000",
      status: "Pending",
    },
    {
      title: "Subscription - Pro Plan",
      time: "2 Min ago",
      amount: "₹ 20,000",
      status: "Completed",
    },
    {
      title: "Payment from client B",
      time: "2 Min ago",
      amount: "₹ 20,000",
      status: "Completed",
    },
  ]);

  return (
    <div className="wallet-root">
      {/* MAIN */}
      <main className="main">
        {/* HEADER WITH PROFILE ICON */}
        <div className="header">
          <div>
            <h2>My Wallet</h2>
            <p className="subtitle">Track your payments and earnings</p>
          </div>

          {/* PROFILE ICON */}
          <div className="profile-icon">
            <span>👤</span>
          </div>
        </div>

        {/* TOP SECTION */}
        <div className="top-grid">
          <div className="card wide">
            <div>
              <p className="label">Total Wallet Balance</p>
              <h3>₹ {wallet.total}</h3>
            </div>
            <div className="split">
              <span>
                Today <br />₹ {wallet.today}
              </span>
              <span>
                This Week <br />₹ {wallet.week}
              </span>
              <span>
                This Month <br />₹ {wallet.month}
              </span>
            </div>
          </div>

          <div className="card">
            <p className="label">Live Earnings</p>
            <h3>₹ {wallet.live}</h3>
            <span className="hint">Ready to withdraw</span>
          </div>

          <div className="card">
            <p className="label">Available Balance</p>
            <h3>₹ {wallet.available}</h3>
            <span className="hint">Ready to withdraw</span>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <h3 className="section-title">Quick Actions</h3>

        <div className="actions-grid">
          <div className="action green">
            <strong>Withdraw Amount</strong>
            <span>Transfer to your bank account</span>
          </div>

          <div className="action gold">
            <strong>View transactions</strong>
            <span>See all your payment history</span>
          </div>

          <div className="action purple">
            <strong>Add payout methods</strong>
            <span>Connect a new bank or card</span>
          </div>
        </div>

        {/* BOTTOM GRID */}
        <div className="bottom-grid">
          <div id="earnings">
            <div className="card">
              <p className="label">Pending Release</p>
              <h3>₹ {wallet.pending}.00</h3>
              <span className="hint">Processing (1–5 days)</span>
            </div>

            <div className="card">
              <p className="label">Life Time Earnings</p>
              <h3>₹ {wallet.lifetime}.00</h3>
              <span className="hint">Since Jan 2025</span>
            </div>
          </div>

          <div className="card wActivity">
            <h4>Recent Activity</h4>
            {activities.map((a, i) => (
              <div className="activity-row" key={i}>
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.time}</p>
                </div>

                <div className="right">
                  <strong>{a.amount}</strong>
                  <span className={a.status.toLowerCase()}>{a.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
