import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function AdminDashboardPage() {
  const { logout } = useAuth();

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Admin Dashboard
          </h1>
          <div className="nav-actions">
            <Link to="/dashboard" className="btn btn-outline">
              <i className="fas fa-tachometer-alt"></i>
              User Dashboard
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
            <i className="fas fa-cogs"></i>
            Admin Dashboard
          </h2>
          <p>System overview and management tools for administrators.</p>
        </header>

        <div className="admin-cards-grid">
          <Link to="/admin/summary" className="card admin-card">
            <div className="admin-card-icon">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div className="admin-card-content">
              <h3>Summary</h3>
              <p>KPIs and system totals</p>
            </div>
            <div className="admin-card-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
          </Link>

          <Link to="/admin/agents" className="card admin-card">
            <div className="admin-card-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="admin-card-content">
              <h3>Agents</h3>
              <p>Create and assign agents</p>
            </div>
            <div className="admin-card-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
          </Link>

          <Link to="/admin/claims" className="card admin-card">
            <div className="admin-card-icon">
              <i className="fas fa-clipboard-check"></i>
            </div>
            <div className="admin-card-content">
              <h3>Claims</h3>
              <p>Review and decide on claims</p>
            </div>
            <div className="admin-card-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
          </Link>

          <Link to="/admin/audit" className="card admin-card">
            <div className="admin-card-icon">
              <i className="fas fa-history"></i>
            </div>
            <div className="admin-card-content">
              <h3>Audit</h3>
              <p>Recent system activity</p>
            </div>
            <div className="admin-card-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
