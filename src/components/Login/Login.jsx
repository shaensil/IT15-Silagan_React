import './Login.css';

export default function Login({ onLogin }) {
  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back</h1>
        <p>Ready to hit the books?</p>
        <input type="email" placeholder="University Email" />
        <input type="password" placeholder="Password" />
        <button onClick={onLogin} className="primary-btn">Sign In</button>
      </div>
    </div>
  );
}