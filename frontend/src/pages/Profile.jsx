import { useNavigate } from "react-router-dom";
import { getUserSession, clearUserSession } from "../assets/store";
import "../styles/profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const user = getUserSession();

  const logout = () => {
    clearUserSession();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="profile-page" style={{ justifyContent:"center", alignItems:"center" }}>
        <h2>No user logged in</h2>
        <button onClick={() => navigate("/login")} style={{ marginTop:16 }}>Go to Login</button>
      </div>
    );
  }

  const initials = user.fullName?.charAt(0).toUpperCase() || "U";

  return (
    <div className="profile-page">

      {/* ── LEFT ── */}
      <div className="profile-left">
        <div className="avatar-wrap">
          <div className="avatar-ring">
            <div className="avatar-inner">{initials}</div>
          </div>
          <div className="online-dot" />
        </div>

        <h2>{user.fullName}</h2>
        <p className="user-email">{user.email}</p>

        <div className="role-badge">{user.role || "User"}</div>

        <div className="divider" />

        <div className="meta-list">
          <div className="meta-item">
            <div className="meta-icon">🗓</div>
            <div className="meta-text">
              <span>Member Since</span>
              <p>{user.createdAt?.slice(0, 7) || "—"}</p>
            </div>
          </div>
          <div className="meta-item">
            <div className="meta-icon">📍</div>
            <div className="meta-text">
              <span>Location</span>
              <p>{user.location || "Not set"}</p>
            </div>
          </div>
          <div className="meta-item">
            <div className="meta-icon">🔐</div>
            <div className="meta-text">
              <span>Last Login</span>
              <p>Today</p>
            </div>
          </div>
        </div>

        <button className="logout-btn" onClick={logout}>→ Logout</button>
      </div>

      {/* ── RIGHT ── */}
      <div className="profile-right">

        <div className="page-header">
          <h3>Account Overview</h3>
          <p>Manage your profile, activity, and account settings.</p>
        </div>

        {/* STATS */}
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-icon">🔍</div>
            <div className="stat-label">Items Searched</div>
            <div className="stat-value">{user.stats?.searched ?? 24}</div>
            <div className="stat-sub">+3 this week</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-label">Items Reported</div>
            <div className="stat-value gold">{user.stats?.reported ?? 8}</div>
            <div className="stat-sub">2 resolved</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-label">Items Claimed</div>
            <div className="stat-value green">{user.stats?.claimed ?? 5}</div>
            <div className="stat-sub">All verified</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-label">Trust Score</div>
            <div className="stat-value gold">98%</div>
            <div className="stat-sub">Excellent</div>
          </div>
        </div>

        {/* INFO ROW */}
        <div className="info-row">
          <div className="info-card">
            <h4><span>👤</span> Personal Info</h4>
            <div className="info-row-item">
              <span className="info-key">Full Name</span>
              <span className="info-val">{user.fullName}</span>
            </div>
            <div className="info-row-item">
              <span className="info-key">Email</span>
              <span className="info-val">{user.email}</span>
            </div>
            <div className="info-row-item">
              <span className="info-key">User ID</span>
              <span className="info-val">#{user.id || "N/A"}</span>
            </div>
            <div className="info-row-item">
              <span className="info-key">Role</span>
              <span className="info-val">{user.role || "User"}</span>
            </div>
          </div>

          <div className="info-card">
            <h4><span>🔒</span> Account Status</h4>
            <div className="info-row-item">
              <span className="info-key">Account</span>
              <span className="info-val"><span className="badge-active">Active</span></span>
            </div>
            <div className="info-row-item">
              <span className="info-key">Email</span>
              <span className="info-val"><span className="badge-verified">Verified</span></span>
            </div>
            <div className="info-row-item">
              <span className="info-key">Joined</span>
              <span className="info-val">{user.createdAt?.slice(0, 10) || "Today"}</span>
            </div>
            <div className="info-row-item">
              <span className="info-key">2FA</span>
              <span className="info-val">Enabled</span>
            </div>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="activity-card">
          <h4><span>⚡</span> Recent Activity</h4>
          <div className="activity-list">
            {[
              { icon:"🔍", title:"Searched for Lost Wallet", sub:"FindIt · Lost Items", time:"2h ago" },
              { icon:"📦", title:"Reported a New Lost Item", sub:"FindIt · Found Reports", time:"Yesterday" },
              { icon:"📍", title:"Updated Profile Information", sub:"Settings · Profile Edit", time:"3 days ago" },
              { icon:"✅", title:"Account Successfully Verified", sub:"Auth · Email Verification", time:"Jun 1" },
            ].map((a, i) => (
              <div className="activity-item" key={i}>
                <div className="act-icon">{a.icon}</div>
                <div className="act-info">
                  <p>{a.title}</p>
                  <span>{a.sub}</span>
                </div>
                <span className="act-time">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}