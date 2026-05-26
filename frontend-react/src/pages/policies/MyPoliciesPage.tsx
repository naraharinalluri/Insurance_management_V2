import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { policyService, type UserPolicy } from '@/services/api-services';
import { ApiError } from '@/lib/api';

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}

function getStatusClass(status: string): string {
  switch (status?.toUpperCase()) {
    case 'ACTIVE':
      return 'badge-success';
    case 'CANCELLED':
      return 'badge-error';
    case 'EXPIRED':
      return 'badge-warning';
    default:
      return 'badge-info';
  }
}

export default function MyPoliciesPage() {
  const { logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [policies, setPolicies] = useState<UserPolicy[]>([]);

  const load = async () => {
    setLoading(true);
    try {
      const items = await policyService.getUserPolicies();
      setPolicies(items);
      setError('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load policies');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (policyId: string) => {
    if (!confirm('Cancel this policy?')) return;
    try {
      await policyService.cancelPolicy(policyId);
      load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to cancel policy');
    }
  };

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            My Policies
          </h1>
          <div className="nav-actions">
            <Link to="/dashboard" className="btn btn-outline">
              <i className="fas fa-tachometer-alt"></i>
              Dashboard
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
            <i className="fas fa-user-shield"></i>
            My Policies
          </h2>
          <p>View and manage your purchased insurance policies.</p>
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

        {!loading && (
          <div className="policies-section">
            {policies.length === 0 && (
              <div className="card empty-state">
                <div className="empty-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <h3>No policies purchased</h3>
                <p>
                  You haven&apos;t purchased any insurance policies yet. Browse our available policies
                  to get started.
                </p>
                <Link to="/policies" className="btn btn-primary">
                  <i className="fas fa-search"></i>
                  Browse Policies
                </Link>
              </div>
            )}

            {policies.length > 0 && (
              <div className="policies-grid">
                {policies.map((up) => (
                  <div key={up._id} className="card policy-card">
                    <div className="policy-header">
                      <div className="policy-icon">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <div className="policy-info">
                        <h3>{up.policyProductId.title}</h3>
                        <p className="policy-code">Policy ID: {up._id.slice(-8)}</p>
                      </div>
                      <div className="policy-status">
                        <span className={`badge ${getStatusClass(up.status)}`}>{up.status}</span>
                      </div>
                    </div>

                    <div className="policy-details">
                      <div className="detail-item">
                        <span className="detail-label">Start Date:</span>
                        <span className="detail-value">{formatDate(up.startDate)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">End Date:</span>
                        <span className="detail-value">{formatDate(up.endDate)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Premium:</span>
                        <span className="detail-value">${up.policyProductId.premium}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Term:</span>
                        <span className="detail-value">{up.policyProductId.termMonths} months</span>
                      </div>
                    </div>

                    <div className="policy-actions">
                      {up.status === 'ACTIVE' ? (
                        <button type="button" className="btn btn-error" onClick={() => cancel(up._id)}>
                          <i className="fas fa-times"></i>
                          Cancel Policy
                        </button>
                      ) : (
                        <button type="button" className="btn btn-outline" disabled>
                          <i className="fas fa-ban"></i>
                          Policy {up.status}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
