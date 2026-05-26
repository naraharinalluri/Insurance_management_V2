import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { claimService, paymentService, policyService } from '@/services/api-services';
import type { Claim, Payment, UserPolicy } from '@/services/api-services';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [userPolicies, setUserPolicies] = useState<UserPolicy[]>([]);
  const [recentClaims, setRecentClaims] = useState<Claim[]>([]);
  const [recentPayments, setRecentPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        const policies = await policyService.getUserPolicies();
        setUserPolicies(policies);
      } catch (error) {
        console.error('Error loading policies:', error);
      } finally {
        setLoading(false);
      }

      try {
        const claims = await claimService.getClaims();
        setRecentClaims(claims.slice(0, 5));
      } catch (error) {
        console.error('Error loading claims:', error);
      }

      try {
        const payments = await paymentService.getUserPayments();
        setRecentPayments(payments.slice(0, 5));
      } catch (error) {
        console.error('Error loading payments:', error);
      }
    };

    loadDashboardData();
  }, []);

  const getActivePoliciesCount = () => userPolicies.filter((p) => p.status === 'ACTIVE').length;
  const getPendingClaimsCount = () => recentClaims.filter((c) => c.status === 'PENDING').length;

  return (
    <div className="page">
      <nav className="nav">
        <div className="container nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Insurance Dashboard
          </h1>
          <div className="nav-actions">
            <span className="welcome">
              <i className="fas fa-user-circle"></i>
              Welcome, {user?.name}
            </span>
            <Link to="/showcase/interop" className="btn btn-outline">
              <i className="fas fa-plug"></i>
              Interop Demo
            </Link>
            <button type="button" className="btn" onClick={logout}>
              <i className="fas fa-sign-out-alt"></i>
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="section-header">
          <h2>
            <i className="fas fa-chart-line"></i>
            Dashboard
          </h2>
          <p>
            Here&apos;s a quick overview of your insurance portfolio and activities. Stay on top of
            your policies, claims, and payments.
          </p>
        </header>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        )}

        {!loading && (
          <section className="section">
            <div className="stats-grid">
              <div className="card stat card-glow">
                <div className="stat-content">
                  <div className="stat-icon-wrapper policies">
                    <i className="fas fa-file-contract stat-icon"></i>
                  </div>
                  <div className="stat-label">Active Policies</div>
                  <div className="stat-value">{getActivePoliciesCount()}</div>
                  <p className="stat-desc">Policies currently protecting you and your assets</p>
                </div>
              </div>

              <div className="card stat card-glow">
                <div className="stat-content">
                  <div className="stat-icon-wrapper claims">
                    <i className="fas fa-clipboard-check stat-icon"></i>
                  </div>
                  <div className="stat-label">Pending Claims</div>
                  <div className="stat-value">{getPendingClaimsCount()}</div>
                  <p className="stat-desc">Claims awaiting review or approval</p>
                </div>
              </div>

              <div className="card stat card-glow">
                <div className="stat-content">
                  <div className="stat-icon-wrapper payments">
                    <i className="fas fa-credit-card stat-icon"></i>
                  </div>
                  <div className="stat-label">Total Payments</div>
                  <div className="stat-value">{recentPayments.length}</div>
                  <p className="stat-desc">Payments made over time for your policies</p>
                </div>
              </div>

              <div className="card stat card-glow">
                <div className="stat-content">
                  <div className="stat-icon-wrapper total">
                    <i className="fas fa-shield-alt stat-icon"></i>
                  </div>
                  <div className="stat-label">Total Policies</div>
                  <div className="stat-value">{userPolicies.length}</div>
                  <p className="stat-desc">All policies you have purchased</p>
                </div>
              </div>
            </div>

            <div className="card quick-actions">
              <div className="qa-inner">
                <h3>
                  <i className="fas fa-bolt"></i>
                  Quick Actions
                </h3>
                <p>Access the most common actions instantly and manage your insurance efficiently.</p>
                <div className="qa-grid">
                  <Link to="/policies" className="action-card">
                    <div className="action-icon-wrapper view">
                      <i className="fas fa-file-invoice action-icon"></i>
                    </div>
                    <h4>View Policies</h4>
                    <p>Check all your active and expired policies at a glance.</p>
                  </Link>

                  <Link to="/claims" className="action-card">
                    <div className="action-icon-wrapper submit">
                      <i className="fas fa-plus-circle action-icon"></i>
                    </div>
                    <h4>Submit Claim</h4>
                    <p>File a new claim quickly and track its progress.</p>
                  </Link>

                  <Link to="/payments" className="action-card">
                    <div className="action-icon-wrapper payment">
                      <i className="fas fa-credit-card action-icon"></i>
                    </div>
                    <h4>Make Payment</h4>
                    <p>Pay premiums or outstanding balances in one click.</p>
                  </Link>

                  <Link to="/policies" className="action-card">
                    <div className="action-icon-wrapper buy">
                      <i className="fas fa-shopping-cart action-icon"></i>
                    </div>
                    <h4>Buy Policy</h4>
                    <p>Purchase new insurance policies tailored to your needs.</p>
                  </Link>

                  <Link to="/user/policies" className="action-card">
                    <div className="action-icon-wrapper manage">
                      <i className="fas fa-user-shield action-icon"></i>
                    </div>
                    <h4>My Policies</h4>
                    <p>View, update, or cancel your existing policies safely.</p>
                  </Link>

                  {user?.role === 'admin' && (
                    <Link to="/admin" className="action-card admin">
                      <div className="action-icon-wrapper admin">
                        <i className="fas fa-cogs action-icon"></i>
                      </div>
                      <h4>Admin Panel</h4>
                      <p>Manage users, agents, claims, and system settings.</p>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
