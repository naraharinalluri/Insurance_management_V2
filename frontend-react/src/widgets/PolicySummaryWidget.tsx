import { useEffect, useRef, useState } from 'react';
import { policyService, type PolicyProduct } from '@/services/api-services';
import type { Fdc3ContactContext, Fdc3Context } from '@/core/fdc3/fdc3.types';

export function PolicySummaryWidget() {
  const [policy, setPolicy] = useState<PolicyProduct | null>(null);
  const [loading, setLoading] = useState(false);
  const requestSeq = useRef(0);

  useEffect(() => {
    let listener: { unsubscribe: () => void } | undefined;
    let cancelled = false;

    async function loadPolicy(policyId: string) {
      const seq = ++requestSeq.current;
      setLoading(true);
      try {
        const data = await policyService.getPolicyProductById(policyId);
        if (seq !== requestSeq.current) return;
        setPolicy(data);
      } catch {
        if (seq !== requestSeq.current) return;
        setPolicy(null);
      } finally {
        if (seq === requestSeq.current) setLoading(false);
      }
    }

    function onContext(ctx: Fdc3Context) {
      const contact = ctx as Fdc3ContactContext;
      const policyId = contact.id?.policyId;
      if (!policyId) {
        requestSeq.current += 1;
        setPolicy(null);
        setLoading(false);
        return;
      }
      void loadPolicy(policyId);
    }

    void (async () => {
      if (!window.fdc3) return;
      listener = await window.fdc3.addContextListener('fdc3.contact', onContext);
      if (cancelled) listener.unsubscribe();
    })();

    return () => {
      cancelled = true;
      listener?.unsubscribe();
    };
  }, []);

  return (
    <div className="widget policy-summary-widget">
      <header className="widget-header">
        <h3>Policy Summary</h3>
        <span className="widget-id">insurance.policy-summary</span>
      </header>
      {loading && (
        <div className="loading">
          <div className="spinner" />
        </div>
      )}
      {!loading && !policy && (
        <div className="empty">Listening on fdc3.contact — select a policy from the list.</div>
      )}
      {policy && (
        <div className={`summary-body${loading ? ' is-loading' : ''}`}>
          <div className="head">
            <div className="title">{policy.title}</div>
            <div className="code">Code: {policy.code}</div>
          </div>
          <p className="desc">{policy.description}</p>
          <div className="meta-grid">
            <div>
              <span className="lbl">Premium</span>
              <strong>${policy.premium}</strong>
            </div>
            <div>
              <span className="lbl">Term</span>
              <strong>{policy.termMonths} months</strong>
            </div>
            <div>
              <span className="lbl">Min. Coverage</span>
              <strong>${policy.minSumInsured}</strong>
            </div>
          </div>
          <div className="ctx-trail">
            received: <span className="key">fdc3.contact</span>{' '}
            <span className="val">{`{ id: { policyId: "${policy._id}" } }`}</span>
          </div>
        </div>
      )}
    </div>
  );
}
