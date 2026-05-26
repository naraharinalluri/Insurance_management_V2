import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { claimService, policyService, type Claim, type UserPolicy } from '@/services/api-services';
import { ApiError } from '@/lib/api';

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString();
}

function statusClass(status: string): string {
  switch (status) {
    case 'PENDING':
      return 'badge badge-pending';
    case 'APPROVED':
      return 'badge badge-approved';
    case 'REJECTED':
      return 'badge badge-rejected';
    default:
      return 'badge';
  }
}

export default function ClaimListPage() {
  const { user, logout } = useAuth();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [policies, setPolicies] = useState<UserPolicy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitForm, setSubmitForm] = useState({
    policyId: '',
    incidentDate: '',
    description: '',
    amount: '',
  });

  const loadClaims = async () => {
    setLoading(true);
    try {
      const data = await claimService.getClaims();
      setClaims(data);
      setError('');
    } catch (err) {
      setError('Failed to load claims. Please try again.');
      console.error('Error loading claims:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadPolicies = async () => {
    try {
      const data = await policyService.getUserPolicies();
      setPolicies(data);
    } catch {
      /* non-blocking */
    }
  };

  useEffect(() => {
    loadClaims();
    loadPolicies();
  }, []);

  const submitFormInvalid =
    !submitForm.policyId ||
    !submitForm.incidentDate ||
    !submitForm.description ||
    !submitForm.amount ||
    Number(submitForm.amount) < 1;

  const submitClaim = async (e: FormEvent) => {
    e.preventDefault();
    if (submitFormInvalid) {
      setError('Please fill in all required fields correctly.');
      return;
    }
    setError('');
    try {
      await claimService.submitClaim({
        policyId: submitForm.policyId,
        incidentDate: submitForm.incidentDate,
        description: submitForm.description,
        amount: Number(submitForm.amount),
      });
      setSubmitForm({ policyId: '', incidentDate: '', description: '', amount: '' });
      loadClaims();
    } catch (err) {
      console.error('Claim submission error:', err);
      setError(err instanceof ApiError ? err.message : 'Failed to submit claim. Please try again.');
    }
  };

  const updateStatus = async (claimId: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      await claimService.updateClaimStatus(claimId, { status });
      loadClaims();
    } catch (err) {
      console.error('Failed to update claim', err);
    }
  };

  const isAdminOrAgent = user?.role === 'admin' || user?.role === 'agent';

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Insurance Claims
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
            <i className="fas fa-clipboard-check"></i>
            Insurance Claims
          </h2>
          <p>Submit new claims and track the status of your existing insurance claims.</p>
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

        <div className="card form-card">
          <h3>
            <i className="fas fa-plus-circle"></i>
            Submit New Claim
          </h3>
          <form onSubmit={submitClaim} className="form-grid">
            <div className="form-group">
              <label className="form-label">Policy</label>
              <select
                className="form-select"
                value={submitForm.policyId}
                onChange={(e) => setSubmitForm({ ...submitForm, policyId: e.target.value })}
              >
                <option value="" disabled>
                  Select policy
                </option>
                {policies.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.policyProductId.title || p._id}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Incident Date</label>
              <input
                className="form-input"
                type="date"
                value={submitForm.incidentDate}
                onChange={(e) => setSubmitForm({ ...submitForm, incidentDate: e.target.value })}
              />
            </div>

            <div className="form-group full">
              <label className="form-label">Description</label>
              <textarea
                className="form-textarea"
                placeholder="Describe the incident"
                value={submitForm.description}
                onChange={(e) => setSubmitForm({ ...submitForm, description: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Amount ($)</label>
              <input
                className="form-input"
                type="number"
                min={1}
                placeholder="Enter claim amount"
                value={submitForm.amount}
                onChange={(e) => setSubmitForm({ ...submitForm, amount: e.target.value })}
              />
            </div>

            <div className="full">
              <button className="btn btn-primary" type="submit" disabled={submitFormInvalid}>
                <i className="fas fa-paper-plane"></i>
                Submit Claim
              </button>
            </div>
          </form>
        </div>

        {!loading && !error && (
          <div className="claims-section">
            {claims.length === 0 && (
              <div className="card empty-state">
                <div className="empty-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <h3>No claims submitted</h3>
                <p>You haven&apos;t submitted any claims yet. Use the form above to submit your first claim.</p>
              </div>
            )}

            {claims.length > 0 && (
              <div className="claims-grid">
                {claims.map((claim) => (
                  <div key={claim._id} className="card claim-card">
                    <div className="claim-header">
                      <div className="claim-icon">
                        <i className="fas fa-file-invoice"></i>
                      </div>
                      <div className="claim-info">
                        <h3>Claim #{claim._id.slice(-8)}</h3>
                        <p className="claim-date">Submitted: {formatDate(claim.createdAt)}</p>
                      </div>
                      <div className="claim-status">
                        <span className={statusClass(claim.status)}>{claim.status}</span>
                      </div>
                    </div>

                    <div className="claim-details">
                      <div className="detail-item">
                        <span className="detail-label">Description:</span>
                        <span className="detail-value">{claim.description}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Amount:</span>
                        <span className="detail-value">${claim.amountClaimed}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Incident Date:</span>
                        <span className="detail-value">{formatDate(claim.incidentDate)}</span>
                      </div>
                    </div>

                    {claim.decisionNotes && (
                      <div className="decision-notes">
                        <h4>
                          <i className="fas fa-sticky-note"></i>
                          Decision Notes
                        </h4>
                        <p>{claim.decisionNotes}</p>
                      </div>
                    )}

                    {isAdminOrAgent && (
                      <div className="claim-actions">
                        <button
                          type="button"
                          className="btn btn-success"
                          onClick={() => updateStatus(claim._id, 'APPROVED')}
                        >
                          <i className="fas fa-check"></i>
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-error"
                          onClick={() => updateStatus(claim._id, 'REJECTED')}
                        >
                          <i className="fas fa-times"></i>
                          Reject
                        </button>
                      </div>
                    )}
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
