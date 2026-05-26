import { useEffect, useState } from 'react';
import { policyService, type PolicyProduct } from '@/services/api-services';
import type { Fdc3ContactContext, Fdc3Context } from '@/core/fdc3/fdc3.types';

export function PolicyListWidget() {
  const [policies, setPolicies] = useState<PolicyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedPolicyId, setSelectedPolicyId] = useState<string | null>(null);

  useEffect(() => {
    policyService
      .getPolicyProducts()
      .then(setPolicies)
      .catch(() => setError('Failed to load policies.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let listener: { unsubscribe: () => void } | undefined;
    let cancelled = false;

    void (async () => {
      if (!window.fdc3) return;
      listener = await window.fdc3.addContextListener('fdc3.contact', (ctx: Fdc3Context) => {
        const contact = ctx as Fdc3ContactContext;
        setSelectedPolicyId(contact.id?.policyId ?? null);
      });
      if (cancelled) listener.unsubscribe();
    })();

    return () => {
      cancelled = true;
      listener?.unsubscribe();
    };
  }, []);

  async function selectPolicy(policy: PolicyProduct) {
    setSelectedPolicyId(policy._id);
    const context: Fdc3ContactContext = {
      type: 'fdc3.contact',
      id: { policyId: policy._id, code: policy.code, title: policy.title },
      name: policy.title,
    };
    if (!window.fdc3) {
      setError('FDC3 agent not available.');
      return;
    }
    await window.fdc3.broadcast(context);
  }

  return (
    <div className="widget policy-list-widget">
      <header className="widget-header">
        <h3>Policy List</h3>
        <span className="widget-id">insurance.policy-list</span>
      </header>
      {loading && (
        <div className="loading">
          <div className="spinner" />
        </div>
      )}
      {error && <div className="alert alert-error">{error}</div>}
      {!loading && !error && (
        <ul className="policy-rows">
          {policies.map((policy) => (
            <li
              key={policy._id}
              className={`policy-row${selectedPolicyId === policy._id ? ' selected' : ''}`}
              onClick={() => void selectPolicy(policy)}
            >
              <span className="code">{policy.code}</span>
              <span className="title">{policy.title}</span>
              <span className="premium">${policy.premium}</span>
            </li>
          ))}
        </ul>
      )}
      {!loading && !error && policies.length === 0 && (
        <p className="empty">No policies available.</p>
      )}
    </div>
  );
}
