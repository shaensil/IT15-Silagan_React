import './Settings.css';

export default function Settings() {
  return (
    <div className="settings-page">
      <h1>Account Settings</h1>
      <div className="settings-card">

        <div className="settings-section">
          <h3>Profile</h3>
          <div className="profile-avatar">
            <div className="avatar-circle">S</div>
            <div>
              <p className="avatar-name">Student_42</p>
              <p className="avatar-sub">University Student</p>
            </div>
          </div>
          <div className="form-group">
            <label>Display Name</label>
            <input type="text" defaultValue="Student_42" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" defaultValue="student42@university.edu" />
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea defaultValue="Studying hard every day 📚" rows={3} />
          </div>
        </div>

        <div className="settings-section">
          <h3>Study</h3>
          <div className="form-group">
            <label>Study Goal (Hours/Week)</label>
            <input type="number" defaultValue="20" />
          </div>
        </div>

        <div className="settings-section">
          <h3>Privacy</h3>
          <div className="toggle-row">
            <div>
              <span className="toggle-label">Public Profile</span>
              <p className="toggle-desc">Allow others to view your profile</p>
            </div>
            <input type="checkbox" defaultChecked />
          </div>
        </div>

        <button className="primary-btn">Save Changes</button>
      </div>
    </div>
  );
}