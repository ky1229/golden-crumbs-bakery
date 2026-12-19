import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);

    try {
      const res = await fetch('/api/admin/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username, password }),
      });

      let data = {};
      try { data = await res.json(); } catch { /* the response wasn't JSON */ }

      if (!res.ok || data.error) {
        setError(data.error || 'Login failed. Please try again.');
        return;
      }
      navigate('/admin');
    } catch {
      setError('Could not reach the server. Is Apache running?');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="login-section" onSubmit={handleLogin}>
      <h1 className="login-title">Login</h1>
      {error && <p className="login-error" role="alert">{error}</p>}

      <label htmlFor="admin-username">Username</label>
      <input
        id="admin-username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        autoComplete="username"
        required
      />

      <label htmlFor="admin-password">Password</label>
      <input
        id="admin-password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        required
      />

      <button type="submit" className="btn-login" disabled={busy}>
        {busy ? 'Logging in…' : 'Login'}
      </button>
    </form>
  );
}