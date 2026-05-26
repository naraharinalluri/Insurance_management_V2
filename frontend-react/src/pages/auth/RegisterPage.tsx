import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/lib/api';

export default function RegisterPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const passwordMismatch = confirmPassword !== password;
  const formInvalid =
    !name ||
    name.length < 2 ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !password ||
    password.length < 6 ||
    !confirmPassword ||
    passwordMismatch;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formInvalid) return;
    setLoading(true);
    setError('');
    try {
      await signup({ name, email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Registration failed. Please try again.');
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
                <i className="fas fa-user-plus"></i>
                Create Your Account
              </h2>
              <p>Join thousands of satisfied customers and get comprehensive insurance coverage</p>
            </div>

            <form onSubmit={onSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  <i className="fas fa-user"></i>
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                />
                {touched.name && (!name || name.length < 2) && (
                  <div className="error">
                    {!name && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Name is required
                      </div>
                    )}
                    {name && name.length < 2 && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Name must be at least 2 characters
                      </div>
                    )}
                  </div>
                )}
              </div>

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
                {touched.email && (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && (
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
                {touched.password && (!password || password.length < 6) && (
                  <div className="error">
                    {!password && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Password is required
                      </div>
                    )}
                    {password && password.length < 6 && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Password must be at least 6 characters
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  <i className="fas fa-lock"></i>
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  className="form-input"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
                />
                {touched.confirmPassword && (!confirmPassword || passwordMismatch) && (
                  <div className="error">
                    {!confirmPassword && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Please confirm your password
                      </div>
                    )}
                    {confirmPassword && passwordMismatch && (
                      <div>
                        <i className="fas fa-exclamation-circle"></i>
                        Passwords do not match
                      </div>
                    )}
                  </div>
                )}
              </div>

              {error && (
                <div className="alert error-alert">
                  <i className="fas fa-exclamation-triangle"></i>
                  {error}
                </div>
              )}

              <button type="submit" className="btn btn-primary" disabled={formInvalid || loading}>
                {!loading && <i className="fas fa-user-plus"></i>}
                {loading && <span className="spinner"></span>}
                {loading ? 'Creating account...' : 'Create Account'}
              </button>

              <div className="auth-footer">
                <p>
                  Already have an account?{' '}
                  <Link to="/login" className="auth-link">
                    <i className="fas fa-sign-in-alt"></i>
                    Sign in here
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
