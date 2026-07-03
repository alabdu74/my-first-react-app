import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../auth';
import './login.css';

const title = process.env.REACT_APP_SITE_TITLE || 'Acme Product Co.';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    if (login(password)) {
      navigate('/admin');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>{title} admin</h2>
        <p className="muted">Enter your admin password to manage products.</p>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="form-error">{error}</div>}
        <div className="login-actions">
          <button type="submit" className="primary-button">Sign in</button>
        </div>
      </form>
    </div>
  );
}
