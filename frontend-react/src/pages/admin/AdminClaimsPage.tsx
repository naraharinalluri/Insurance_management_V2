import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { claimService, type Claim } from '@/services/api-services';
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
    case 'APPROVED':
      return 'badge-success';
    case 'REJECTED':
      return 'badge-error';
    case 'PENDING':
      return 'badge-warning';
    default:
      return 'badge-info';
  }
}

export default function AdminClaimsPage() {
  const { logout } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [selected, setSelected] = useState<Claim | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const items = await claimService.getClaims();
      setClaims(items);
      setError('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load claims');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const view = async (id: string) => {
    setSelected(null);
    try {
      const c = await claimService.getClaimById(id);
      setSelected(c);
    } catch {
      /* ignore */
    }
  };

  const update = async (id: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      await claimService.updateClaimStatus(id, { status });
      view(id);
      load();
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Admin • Claims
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
            <i className="fas fa-clipboard-check"></i>
            Claims Management
          </h2>
          <p>Review and manage insurance claims submitted by users.</p>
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
          <div className="claims-section">
            {claims.length === 0 && (
              <div className="card empty-state">
                <div className="empty-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <h3>No claims submitted</h3>
                <p>There are currently no claims submitted for review.</p>
              </div>
            )}

            {claims.length > 0 && (
              <div className="claims-grid">
                {claims.map((c) => (
                  <div key={c._id} className="card claim-card">
                    <div className="claim-header">
                      <div className="claim-icon">
                        <i className="fas fa-file-invoice"></i>
                      </div>
                      <div className="claim-info">
                        <h3>Claim #{c._id.slice(-8)}</h3>
                        <p className="claim-description">{c.description}</p>
                      </div>
                      <div className="claim-status">
                        <span className={`badge ${getStatusClass(c.status)}`}>{c.status}</span>
                      </div>
                    </div>

                    <div className="claim-details">
                      <div className="detail-item">
                        <span className="detail-label">Amount:</span>
                        <span className="detail-value">${c.amountClaimed}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Incident Date:</span>
                        <span className="detail-value">{formatDate(c.incidentDate)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">User ID:</span>
                        <span className="detail-value">{c.userId}</span>
                      </div>
                    </div>

                    <div className="claim-actions">
                      <button type="button" className="btn btn-outline" onClick={() => view(c._id)}>
                        <i className="fas fa-eye"></i>
                        View Details
                      </button>
                      <button type="button" className="btn btn-success" onClick={() => update(c._id, 'APPROVED')}>
                        <i className="fas fa-check"></i>
                        Approve
                      </button>
                      <button type="button" className="btn btn-error" onClick={() => update(c._id, 'REJECTED')}>
                        <i className="fas fa-times"></i>
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {selected && (
          <div className="card claim-details-modal">
            <h3>
              <i className="fas fa-file-alt"></i>
              Claim Details
            </h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Claim ID:</span>
                <span className="detail-value">{selected._id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">User ID:</span>
                <span className="detail-value">{selected.userId}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Policy ID:</span>
                <span className="detail-value">{selected.userPolicyId}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Incident Date:</span>
                <span className="detail-value">{formatDate(selected.incidentDate)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Amount:</span>
                <span className="detail-value">${selected.amountClaimed}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className="detail-value">
                  <span className={`badge ${getStatusClass(selected.status)}`}>{selected.status}</span>
                </span>
              </div>
              {selected.decisionNotes && (
                <div className="detail-item full-width">
                  <span className="detail-label">Decision Notes:</span>
                  <span className="detail-value">{selected.decisionNotes}</span>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-success" onClick={() => update(selected._id, 'APPROVED')}>
                <i className="fas fa-check"></i>
                Approve Claim
              </button>
              <button type="button" className="btn btn-error" onClick={() => update(selected._id, 'REJECTED')}>
                <i className="fas fa-times"></i>
                Reject Claim
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>
                <i className="fas fa-times"></i>
                Close
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
