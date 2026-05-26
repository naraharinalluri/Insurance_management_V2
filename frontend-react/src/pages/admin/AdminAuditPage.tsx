import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { adminService, type AuditLog } from '@/services/api-services';
import { ApiError } from '@/lib/api';

function formatTimestamp(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminAuditPage() {
  const { logout } = useAuth();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService
      .getAuditLogs()
      .then((l) => {
        setLogs(l);
        setLoading(false);
      })
      .catch((err) => {
        setError(err instanceof ApiError ? err.message : 'Failed to load audit logs');
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            Admin • Audit Logs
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
            <i className="fas fa-history"></i>
            Audit Logs
          </h2>
          <p>System activity logs and user actions for security and compliance.</p>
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
          <div className="audit-section">
            {logs.length === 0 && (
              <div className="card empty-state">
                <div className="empty-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <h3>No audit logs found</h3>
                <p>There are no audit records available at the moment.</p>
              </div>
            )}

            {logs.length > 0 && (
              <div className="audit-grid">
                {logs.map((log) => (
                  <div key={log._id} className="card audit-card">
                    <div className="audit-header">
                      <div className="audit-icon">
                        <i className="fas fa-history"></i>
                      </div>
                      <div className="audit-info">
                        <h3>{log.action}</h3>
                        <p className="audit-user">User: {log.userName || log.userId}</p>
                      </div>
                      <div className="audit-timestamp">
                        <span className="timestamp">{formatTimestamp(log.timestamp)}</span>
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
