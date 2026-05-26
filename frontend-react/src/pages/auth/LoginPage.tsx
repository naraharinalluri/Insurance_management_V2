import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/lib/api';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailInvalid = touched.email && (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  const passwordInvalid = touched.password && (!password || password.length < 6);
  const formInvalid = !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 6;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formInvalid) return;
    setLoading(true);
    setError('');
    try {
      await login({ email, password, role });
      if (role === 'admin') {
        navigate('/admin');
      } else if (role === 'agent') {
        navigate('/claims');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Insurance Portal
          </h1>
        </div>
      </nav>

      <main className="container">
        <div className="auth-container">
          <div className="card auth-card">
            <div className="section-header">
              <h2>
                <i className="fas fa-sign-in-alt"></i>
                Welcome Back
              </h2>
              <p>Secure access for Customers, Agents, and Administrators</p>
            </div>

            <form onSubmit={onSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  <i className="fas fa-envelope"></i>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                />
                {emailInvalid && (
                  <div className="error">
                    {!email && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Email is required
                      </div>
                    )}
                    {email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Please enter a valid email
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  <i className="fas fa-lock"></i>
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                />
                {passwordInvalid && (
                  <div className="error">
                    <div>
                      <i className="fas fa-exclamation-circle"></i>
                      Password is required
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="role" className="form-label">
                  <i className="fas fa-user-tag"></i>
                  Login as
                </label>
                <select
                  id="role"
                  className="form-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="customer">Customer</option>
                  <option value="agent">Agent</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {error && (
                <div className="alert error-alert">
                  <i className="fas fa-exclamation-triangle"></i>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={formInvalid || loading}>
                {!loading && <i className="fas fa-sign-in-alt"></i>}
                {loading && <span className="spinner"></span>}
                {loading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="auth-footer">
                <p>
                  Don&apos;t have an account?{' '}
                  <Link to="/register" className="auth-link">
                    <i className="fas fa-user-plus"></i>
                    Register here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
