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
      <main className="wallet-main">
        <div className="wallet-header">
          <div>
            <h2>My Wallet</h2>
            <p className="wallet-subtitle">Track your payments and earnings</p>
          </div>
        </div>
        <div className="wallet-top-grid">
          <div className="wallet-card wallet-wide">
            <p className="wallet-label">Total Wallet Balance</p>
            <h3>₹ {wallet.total}</h3>
            <div className="wallet-split">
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

          <div className="wallet-card">
            <p className="wallet-label">Live Earnings</p>
            <h3>₹ {wallet.live}</h3>
            <span className="wallet-hint">Ready to withdraw</span>
          </div>

          <div className="wallet-card">
            <p className="wallet-label">Available Balance</p>
            <h3>₹ {wallet.available}</h3>
            <span className="wallet-hint">Ready to withdraw</span>
          </div>
        </div>

        <h3 className="wallet-section-title">Quick Actions</h3>

        <div className="wallet-actions-grid">
          <div className="wallet-action wallet-green">
            <strong>Withdraw Amount</strong>
            <span>Transfer to your bank account</span>
          </div>

          <div className="wallet-action wallet-gold">
            <strong>View transactions</strong>
            <span>See all your payment history</span>
          </div>

          <div className="wallet-action wallet-purple">
            <strong>Add payout methods</strong>
            <span>Connect a new bank or card</span>
          </div>
        </div>

        <div className="wallet-bottom-grid">
          <div className="wallet-earnings">
            <div className="wallet-card">
              <p className="wallet-label">Pending Release</p>
              <h3>₹ {wallet.pending}.00</h3>
              <span className="wallet-hint">Processing (1–5 days)</span>
            </div>

            <div className="wallet-card">
              <p className="wallet-label">Life Time Earnings</p>
              <h3>₹ {wallet.lifetime}.00</h3>
              <span className="wallet-hint">Since Jan 2025</span>
            </div>
          </div>

          <div className="wallet-card wallet-activity">
            <h4>Recent Activity</h4>
            {activities.map((a, i) => (
              <div className="wallet-activity-row" key={i}>
                <div>
                  <strong>{a.title}</strong>
                  <p>{a.time}</p>
                </div>
                <div className="wallet-right">
                  <strong>{a.amount}</strong>
                  <span
                    className={
                      a.status.toLowerCase() === "completed"
                        ? "wallet-completed"
                        : "wallet-pending"
                    }
                  >
                    {a.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
