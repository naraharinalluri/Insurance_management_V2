import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { adminService, type AdminSummary } from '@/services/api-services';
import { ApiError } from '@/lib/api';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export default function AdminSummaryPage() {
  const { logout } = useAuth();
  const [summary, setSummary] = useState<AdminSummary>({
    users: 0,
    policiesSold: 0,
    claimsPending: 0,
    totalPayments: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService
      .getSummary()
      .then((s) => {
        setSummary(s);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : 'Failed to load summary');
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Admin • Summary
          </h1>
          <div className="nav-actions">
            <Link to="/admin" className="btn btn-outline">
              <i className="fas fa-arrow-left"></i>
              Back to Admin
            </Link>
            <button type="button" onClick={logout} className="btn btn-error">
              <i className="fas fa-sign-out-alt"></i>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="section-header">
          <h2>
            <i className="fas fa-chart-bar"></i>
            System Summary
          </h2>
          <p>Overview of key performance indicators and system statistics.</p>
        </header>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        )}

        {error && (
          <div className="alert error-alert">
            <i className="fas fa-exclamation-triangle"></i>
            {error}
          </div>
        )}

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper users">
                <i className="fas fa-users stat-icon"></i>
              </div>
              <div className="stat-label">Total Users</div>
              <div className="stat-value">{summary?.users || 0}</div>
              <p className="stat-desc">Registered users in the system</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper policies">
                <i className="fas fa-file-contract stat-icon"></i>
              </div>
              <div className="stat-label">Policies Sold</div>
              <div className="stat-value">{summary?.policiesSold || 0}</div>
              <p className="stat-desc">Total policies purchased</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper claims">
                <i className="fas fa-clipboard-check stat-icon"></i>
              </div>
              <div className="stat-label">Pending Claims</div>
              <div className="stat-value">{summary?.claimsPending || 0}</div>
              <p className="stat-desc">Claims awaiting review</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper total">
                <i className="fas fa-dollar-sign stat-icon"></i>
              </div>
              <div className="stat-label">Total Payments</div>
              <div className="stat-value">{formatCurrency(summary?.totalPayments || 0)}</div>
              <p className="stat-desc">Total revenue collected</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
