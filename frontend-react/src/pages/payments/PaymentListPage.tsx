import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { paymentService, policyService, type Payment, type UserPolicy } from '@/services/api-services';
import { ApiError } from '@/lib/api';

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString();
}

function formatAmount(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export default function PaymentListPage() {
  const { logout } = useAuth();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [policies, setPolicies] = useState<UserPolicy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [payForm, setPayForm] = useState({
    policyId: '',
    amount: '',
    method: 'SIMULATED',
    reference: '',
  });

  const loadPayments = async () => {
    setLoading(true);
    try {
      const data = await paymentService.getUserPayments();
      setPayments(data);
      setError('');
    } catch (err) {
      setError('Failed to load payments. Please try again.');
      console.error('Error loading payments:', err);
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
    loadPayments();
    loadPolicies();
  }, []);

  const payFormInvalid =
    !payForm.policyId ||
    !payForm.amount ||
    Number(payForm.amount) < 1 ||
    !payForm.method ||
    !payForm.reference;

  const submitPayment = async (e: FormEvent) => {
    e.preventDefault();
    if (payFormInvalid) return;
    try {
      await paymentService.recordPayment({
        policyId: payForm.policyId,
        amount: Number(payForm.amount),
        method: payForm.method,
        reference: payForm.reference,
      });
      setPayForm({ policyId: '', amount: '', method: 'SIMULATED', reference: '' });
      loadPayments();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to record payment.');
    }
  };

  const getTotalAmount = () => payments.reduce((sum, payment) => sum + payment.amount, 0);
  const getAverageAmount = () => (payments.length > 0 ? getTotalAmount() / payments.length : 0);

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Payment History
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
            <i className="fas fa-credit-card"></i>
            Payment History
          </h2>
          <p>View your payment history, record new payments, and track your transaction details.</p>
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
            Record New Payment
          </h3>
          <form onSubmit={submitPayment} className="form-grid">
            <div className="form-group">
              <label className="form-label">Policy</label>
              <select
                className="form-select"
                value={payForm.policyId}
                onChange={(e) => setPayForm({ ...payForm, policyId: e.target.value })}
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
              <label className="form-label">Amount ($)</label>
              <input
                className="form-input"
                type="number"
                min={1}
                placeholder="Enter payment amount"
                value={payForm.amount}
                onChange={(e) => setPayForm({ ...payForm, amount: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select
                className="form-select"
                value={payForm.method}
                onChange={(e) => setPayForm({ ...payForm, method: e.target.value })}
              >
                <option value="SIMULATED">Simulated</option>
                <option value="OFFLINE">Offline</option>
                <option value="CARD">Card</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Reference</label>
              <input
                className="form-input"
                type="text"
                placeholder="Receipt/Transaction reference"
                value={payForm.reference}
                onChange={(e) => setPayForm({ ...payForm, reference: e.target.value })}
              />
            </div>
            <div className="full">
              <button className="btn btn-primary" type="submit" disabled={payFormInvalid}>
                <i className="fas fa-save"></i>
                Record Payment
              </button>
            </div>
          </form>
        </div>

        {!loading && !error && payments.length > 0 && (
          <div className="stats-grid">
            <div className="card stat card-glow">
              <div className="stat-content">
                <div className="stat-icon-wrapper payments">
                  <i className="fas fa-credit-card stat-icon"></i>
                </div>
                <div className="stat-label">Total Payments</div>
                <div className="stat-value">{payments.length}</div>
                <p className="stat-desc">Number of payments made</p>
              </div>
            </div>
            <div className="card stat card-glow">
              <div className="stat-content">
                <div className="stat-icon-wrapper total">
                  <i className="fas fa-dollar-sign stat-icon"></i>
                </div>
                <div className="stat-label">Total Amount</div>
                <div className="stat-value">{formatAmount(getTotalAmount())}</div>
                <p className="stat-desc">Total amount paid</p>
              </div>
            </div>
            <div className="card stat card-glow">
              <div className="stat-content">
                <div className="stat-icon-wrapper policies">
                  <i className="fas fa-chart-line stat-icon"></i>
                </div>
                <div className="stat-label">Average Payment</div>
                <div className="stat-value">{formatAmount(getAverageAmount())}</div>
                <p className="stat-desc">Average payment amount</p>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="payments-section">
            {payments.length === 0 && (
              <div className="card empty-state">
                <div className="empty-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <h3>No payments recorded</h3>
                <p>You haven&apos;t made any payments yet. Use the form above to record your first payment.</p>
              </div>
            )}

            {payments.length > 0 && (
              <div className="payments-grid">
                {payments.map((payment) => (
                  <div key={payment._id} className="card payment-card">
                    <div className="payment-header">
                      <div className="payment-icon">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div className="payment-info">
                        <h3>Payment #{payment._id.slice(-8)}</h3>
                        <p className="payment-date">{formatDate(payment.createdAt)}</p>
                      </div>
                      <div className="payment-amount">
                        <span className="amount-value">{formatAmount(payment.amount)}</span>
                      </div>
                    </div>

                    <div className="payment-details">
                      <div className="detail-item">
                        <span className="detail-label">Method:</span>
                        <span className="detail-value">{payment.method}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Reference:</span>
                        <span className="detail-value">{payment.reference || 'N/A'}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Policy:</span>
                        <span className="detail-value">{payment.userPolicyId || 'N/A'}</span>
                      </div>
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
