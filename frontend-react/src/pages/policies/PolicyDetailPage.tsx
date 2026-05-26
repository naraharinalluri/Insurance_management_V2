import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { policyService, type PolicyProduct } from '@/services/api-services';
import { ApiError } from '@/lib/api';

export default function PolicyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [policy, setPolicy] = useState<PolicyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [purchaseForm, setPurchaseForm] = useState({
    startDate: '',
    termMonths: '',
    nomineeName: '',
    nomineeRelation: '',
  });
  const [touched, setTouched] = useState({
    startDate: false,
    termMonths: false,
    nomineeName: false,
    nomineeRelation: false,
  });

  useEffect(() => {
    if (!id) return;
    const loadPolicy = async () => {
      setLoading(true);
      try {
        const data = await policyService.getPolicyProductById(id);
        setPolicy(data);
        setPurchaseForm({
          startDate: new Date().toISOString().split('T')[0],
          termMonths: String(data.termMonths),
          nomineeName: '',
          nomineeRelation: '',
        });
      } catch (err) {
        setError('Failed to load policy details. Please try again.');
        console.error('Error loading policy:', err);
      } finally {
        setLoading(false);
      }
    };
    loadPolicy();
  }, [id]);

  const formInvalid =
    !purchaseForm.startDate ||
    !purchaseForm.termMonths ||
    Number(purchaseForm.termMonths) < 1 ||
    !purchaseForm.nomineeName ||
    !purchaseForm.nomineeRelation;

  const onPurchase = async (e: FormEvent) => {
    e.preventDefault();
    if (formInvalid || !policy) return;
    setPurchasing(true);
    setError('');
    setSuccess('');
    try {
      await policyService.purchasePolicy(policy._id, {
        startDate: purchaseForm.startDate,
        termMonths: Number(purchaseForm.termMonths),
        nominee: {
          name: purchaseForm.nomineeName,
          relation: purchaseForm.nomineeRelation,
        },
      });
      setSuccess('Policy purchased successfully!');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to purchase policy. Please try again.');
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Policy Details
          </h1>
          <div className="nav-actions">
            <Link to="/policies" className="btn btn-outline">
              <i className="fas fa-arrow-left"></i>
              Back to Policies
            </Link>
            <Link to="/dashboard" className="btn btn-outline">
              <i className="fas fa-tachometer-alt"></i>
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      <main className="container">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        )}

        <header className="section-header">
          <h2>
            <i className="fas fa-file-contract"></i>
            Policy Details
          </h2>
          <p>Review policy information and purchase your insurance coverage.</p>
        </header>

        {error && (
          <div className="alert error-alert">
            <i className="fas fa-exclamation-triangle"></i>
            {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            <i className="fas fa-check-circle"></i>
            {success}
          </div>
        )}

        {!loading && policy && (
          <div className="policy-details-grid">
            <div className="card policy-info">
              <div className="policy-header">
                <div className="policy-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <div className="policy-title-section">
                  <h2>{policy.title}</h2>
                  <p className="policy-code">Code: {policy.code}</p>
                </div>
              </div>

              <p className="policy-description">{policy.description}</p>

              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Premium</span>
                  <span className="info-value">${policy.premium}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Term</span>
                  <span className="info-value">{policy.termMonths} months</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Minimum Coverage</span>
                  <span className="info-value">${policy.minSumInsured}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Type</span>
                  <span className="info-value">Insurance Policy</span>
                </div>
              </div>
            </div>

            <div className="card purchase-form">
              <h3>
                <i className="fas fa-shopping-cart"></i>
                Purchase Policy
              </h3>
              <form onSubmit={onPurchase}>
                <div className="form-group">
                  <label className="form-label" htmlFor="startDate">
                    Start Date
                  </label>
                  <input
                    type="date"
                    id="startDate"
                    className="form-input"
                    value={purchaseForm.startDate}
                    onChange={(e) => setPurchaseForm({ ...purchaseForm, startDate: e.target.value })}
                    onBlur={() => setTouched((t) => ({ ...t, startDate: true }))}
                  />
                  {touched.startDate && !purchaseForm.startDate && (
                    <div className="error">
                      <i className="fas fa-exclamation-circle"></i>
                      Start date is required
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="termMonths">
                    Term (Months)
                  </label>
                  <input
                    type="number"
                    id="termMonths"
                    min={1}
                    className="form-input"
                    placeholder="Enter term in months"
                    value={purchaseForm.termMonths}
                    onChange={(e) => setPurchaseForm({ ...purchaseForm, termMonths: e.target.value })}
                    onBlur={() => setTouched((t) => ({ ...t, termMonths: true }))}
                  />
                  {touched.termMonths && (!purchaseForm.termMonths || Number(purchaseForm.termMonths) < 1) && (
                    <div className="error">
                      <i className="fas fa-exclamation-circle"></i>
                      {!purchaseForm.termMonths && <div>Term is required</div>}
                      {purchaseForm.termMonths && Number(purchaseForm.termMonths) < 1 && (
                        <div>Term must be at least 1 month</div>
                      )}
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="nomineeName">
                    Nominee Name
                  </label>
                  <input
                    type="text"
                    id="nomineeName"
                    className="form-input"
                    placeholder="Enter nominee's full name"
                    value={purchaseForm.nomineeName}
                    onChange={(e) => setPurchaseForm({ ...purchaseForm, nomineeName: e.target.value })}
                    onBlur={() => setTouched((t) => ({ ...t, nomineeName: true }))}
                  />
                  {touched.nomineeName && !purchaseForm.nomineeName && (
                    <div className="error">
                      <i className="fas fa-exclamation-circle"></i>
                      Nominee name is required
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="nomineeRelation">
                    Relation to Nominee
                  </label>
                  <select
                    id="nomineeRelation"
                    className="form-select"
                    value={purchaseForm.nomineeRelation}
                    onChange={(e) => setPurchaseForm({ ...purchaseForm, nomineeRelation: e.target.value })}
                    onBlur={() => setTouched((t) => ({ ...t, nomineeRelation: true }))}
                  >
                    <option value="">Select relation</option>
                    <option value="spouse">Spouse</option>
                    <option value="child">Child</option>
                    <option value="parent">Parent</option>
                    <option value="sibling">Sibling</option>
                    <option value="other">Other</option>
                  </select>
                  {touched.nomineeRelation && !purchaseForm.nomineeRelation && (
                    <div className="error">
                      <i className="fas fa-exclamation-circle"></i>
                      Nominee relation is required
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={formInvalid || purchasing}>
                    {!purchasing && <i className="fas fa-shopping-cart"></i>}
                    {purchasing && <span className="spinner"></span>}
                    {purchasing ? 'Purchasing...' : 'Purchase Policy'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
