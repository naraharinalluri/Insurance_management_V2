import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { policyService, type PolicyProduct } from '@/services/api-services';
import { ApiError } from '@/lib/api';

export default function PolicyListPage() {
  const { user, logout } = useAuth();
  const [policies, setPolicies] = useState<PolicyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({
    code: '',
    title: '',
    description: '',
    premium: '',
    termMonths: '12',
  });

  const isAdmin = () => user?.role === 'admin';

  const loadPolicies = async () => {
    setLoading(true);
    try {
      const data = await policyService.getPolicyProducts();
      setPolicies(data);
      setError('');
    } catch (err) {
      setError('Failed to load policies. Please try again.');
      console.error('Error loading policies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const createPolicy = async (e: FormEvent) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const premium = Number(addForm.premium);
    const termMonths = Number(addForm.termMonths);
    if (!addForm.code || !addForm.title || !premium || premium < 1 || !termMonths || termMonths < 1) return;

    try {
      await policyService.createPolicyProduct({
        code: addForm.code,
        title: addForm.title,
        description: addForm.description,
        premium,
        termMonths,
      });
      setAddForm({ code: '', title: '', description: '', premium: '', termMonths: '12' });
      loadPolicies();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to create policy.');
    }
  };

  const deletePolicy = async (productId: string) => {
    if (!isAdmin()) return;
    if (!confirm('Delete this policy product?')) return;
    try {
      await policyService.deletePolicyProduct(productId);
      loadPolicies();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to delete policy product.');
    }
  };

  const addFormInvalid =
    !addForm.code ||
    !addForm.title ||
    !addForm.premium ||
    Number(addForm.premium) < 1 ||
    !addForm.termMonths ||
    Number(addForm.termMonths) < 1;

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Insurance Policies
          </h1>
          <div className="nav-actions">
            <Link to="/dashboard" className="btn btn-outline">
              <i className="fas fa-tachometer-alt"></i>
              Dashboard
            </Link>
            <Link to="/showcase/interop" className="btn btn-outline">
              <i className="fas fa-plug"></i>
              Interop Demo
            </Link>
            {isAdmin() && (
              <button type="button" className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                <i className="fas fa-plus"></i>
                Add Policy
              </button>
            )}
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
            <i className="fas fa-file-contract"></i>
            Insurance Policies
          </h2>
          <p>
            Browse and manage our comprehensive range of insurance products designed to protect what
            matters most to you.
          </p>
        </header>

        {isAdmin() && showAddForm && (
          <div className="card form-card">
            <h3>
              <i className="fas fa-plus-circle"></i>
              Add New Policy Product
            </h3>
            <form onSubmit={createPolicy} className="form-grid">
              <div className="form-group">
                <label className="form-label">Policy Code</label>
                <input
                  className="form-input"
                  placeholder="Enter policy code"
                  value={addForm.code}
                  onChange={(e) => setAddForm({ ...addForm, code: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Policy Title</label>
                <input
                  className="form-input"
                  placeholder="Enter policy title"
                  value={addForm.title}
                  onChange={(e) => setAddForm({ ...addForm, title: e.target.value })}
                />
              </div>
              <div className="form-group full">
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  placeholder="Enter policy description"
                  value={addForm.description}
                  onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Premium ($)</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="Enter premium amount"
                  value={addForm.premium}
                  onChange={(e) => setAddForm({ ...addForm, premium: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Term (months)</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="Enter term in months"
                  value={addForm.termMonths}
                  onChange={(e) => setAddForm({ ...addForm, termMonths: e.target.value })}
                />
              </div>
              <div className="full">
                <button className="btn btn-primary" type="submit" disabled={addFormInvalid}>
                  <i className="fas fa-save"></i>
                  Create Policy
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper policies">
                <i className="fas fa-file-contract stat-icon"></i>
              </div>
              <div className="stat-label">Total Policies</div>
              <div className="stat-value">{policies.length}</div>
              <p className="stat-desc">Available insurance products</p>
            </div>
          </div>
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper claims">
                <i className="fas fa-shield-check stat-icon"></i>
              </div>
              <div className="stat-label">Active Policies</div>
              <div className="stat-value">{policies.length - 1}</div>
              <p className="stat-desc">Currently active policies</p>
            </div>
          </div>
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper payments">
                <i className="fas fa-clock stat-icon"></i>
              </div>
              <div className="stat-label">Expiring Soon</div>
              <div className="stat-value">2</div>
              <p className="stat-desc">Policies expiring within 30 days</p>
            </div>
          </div>
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper total">
                <i className="fas fa-dollar-sign stat-icon"></i>
              </div>
              <div className="stat-label">Total Coverage</div>
              <div className="stat-value">$2.4M</div>
              <p className="stat-desc">Combined coverage value</p>
            </div>
          </div>
        </div>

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

        {!loading && !error && (
          <div className="policies-section">
            <div className="policies-header">
              <h3>
                <i className="fas fa-list"></i>
                Available Policies
              </h3>
              <p>Choose from our comprehensive range of insurance products</p>
            </div>

            <div className="policy-grid">
              {policies.map((policy) => (
                <div key={policy._id} className="card policy-card">
                  <div className="policy-header">
                    <div className="policy-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <div className="policy-info">
                      <h3>{policy.title}</h3>
                      <p className="policy-code">Code: {policy.code}</p>
                    </div>
                  </div>
                  <div className="policy-desc">{policy.description}</div>
                  <div className="policy-meta">
                    <div className="meta-item">
                      <span className="meta-label">Premium</span>
                      <strong className="meta-value">${policy.premium}</strong>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Term</span>
                      <strong className="meta-value">{policy.termMonths} months</strong>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Min. Coverage</span>
                      <strong className="meta-value">${policy.minSumInsured}</strong>
                    </div>
                  </div>
                  <div className="policy-actions">
                    <Link to={`/policies/${policy._id}`} className="btn btn-primary">
                      <i className="fas fa-eye"></i>
                      View Details
                    </Link>
                    {isAdmin() && (
                      <button type="button" className="btn btn-error" onClick={() => deletePolicy(policy._id)}>
                        <i className="fas fa-trash"></i>
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && !error && policies.length === 0 && (
          <div className="card empty-state">
            <div className="empty-icon">
              <i className="fas fa-inbox"></i>
            </div>
            <h3>No policies available</h3>
            <p>There are currently no insurance policies available.</p>
          </div>
        )}
      </main>
    </div>
  );
}
