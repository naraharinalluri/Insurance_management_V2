import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { interopLogger } from '@/core/fdc3/interop-logger';
import { PolicyListWidget } from '@/widgets/PolicyListWidget';
import { PolicySummaryWidget } from '@/widgets/PolicySummaryWidget';

export function InteropDemoPage() {
  const { logout } = useAuth();
  const [activity, setActivity] = useState<string[]>([]);
  const [channel, setChannel] = useState('red');

  useEffect(() => {
    const unsubscribe = interopLogger.subscribe(setActivity);
    return () => {
      unsubscribe();
    };
  }, []);

  async function switchChannel(id: string) {
    setChannel(id);
    await window.fdc3?.joinUserChannel(id);
  }

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-exchange-alt brand-icon" />
            FDC3 Interop Showcase
          </h1>
          <div className="nav-actions">
            <Link to="/dashboard" className="btn btn-outline">
              <i className="fas fa-tachometer-alt" /> Dashboard
            </Link>
            <button type="button" className="btn btn-error" onClick={logout}>
              <i className="fas fa-sign-out-alt" /> Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="section-header">
          <h2>
            <i className="fas fa-plug" /> FDC3-Compliant Widget Interop
          </h2>
          <p>
            React widgets communicate via <code>window.fdc3</code> — standard broadcast and context
            listeners. This is the post-migration target state.
          </p>
        </header>

        <div className="channel-bar card" style={{ padding: '1rem 1.5rem', marginBottom: '1rem' }}>
          <span style={{ marginRight: '1rem', color: 'var(--color-text-inverse)' }}>
            Channel: <strong>{channel}</strong>
          </span>
          {(['red', 'blue', 'green'] as const).map((c) => (
            <button
              key={c}
              type="button"
              className="btn btn-sm btn-outline"
              style={{ marginRight: '0.5rem' }}
              onClick={() => switchChannel(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="demo-grid">
          <PolicyListWidget key={`list-${channel}`} />
          <PolicySummaryWidget key={`summary-${channel}`} />
        </div>

        <section className="card activity-panel">
          <header className="activity-header">
            <h3>FDC3 Activity</h3>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => interopLogger.clear()}>
              Clear
            </button>
          </header>
          <div className="activity-log">
            {activity.length === 0 && (
              <p className="hint">Click a policy to see fdc3.broadcast and listener activity.</p>
            )}
            {activity.map((entry, i) => (
              <div key={`${entry}-${i}`} className="log-row">
                {entry}
              </div>
            ))}
          </div>
        </section>

        <section className="card notes">
          <h3>Conversion complete</h3>
          <ul>
            <li>
              <strong>Angular (legacy):</strong> <code>workspaceContext.dispatch(SET_SELECTED_POLICY)</code>
            </li>
            <li>
              <strong>React (FDC3):</strong>{' '}
              <code>fdc3.broadcast(&#123; type: 'fdc3.contact', id: &#123; policyId &#125; &#125;)</code>
            </li>
            <li>
              <strong>React (FDC3):</strong> <code>fdc3.addContextListener('fdc3.contact', handler)</code>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
