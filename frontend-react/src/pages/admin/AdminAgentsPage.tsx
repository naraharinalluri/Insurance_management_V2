import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { adminService, type Agent, type BasicUser } from '@/services/api-services';
import { ApiError } from '@/lib/api';

export default function AdminAgentsPage() {
  const { logout } = useAuth();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [users, setUsers] = useState<BasicUser[]>([]);
  const [error, setError] = useState('');
  const [createForm, setCreateForm] = useState({ name: '', email: '', password: '' });
  const [assignUserIds, setAssignUserIds] = useState<Record<string, string>>({});

  const load = async () => {
    try {
      const data = await adminService.getAgents();
      setAgents(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to load agents');
    }
  };

  useEffect(() => {
    load();
    adminService.getUsers().then(setUsers).catch(() => {});
  }, []);

  const createAgent = async (e: FormEvent) => {
    e.preventDefault();
    if (!createForm.name || !createForm.email || !createForm.password) return;
    try {
      await adminService.createAgent(createForm);
      setCreateForm({ name: '', email: '', password: '' });
      load();
    } catch {
      /* ignore */
    }
  };

  const assign = async (agentId: string) => {
    const userId = assignUserIds[agentId];
    if (!agentId || !userId) return;
    try {
      await adminService.assignAgent(agentId, userId);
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
            Admin • Agents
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
            <i className="fas fa-users"></i>
            Agent Management
          </h2>
          <p>Create new agents and assign users to existing agents.</p>
        </header>

        {error && (
          <div className="alert error-alert">
            <i className="fas fa-exclamation-triangle"></i>
            {error}
          </div>
        )}

        <div className="card form-card">
          <h3>
            <i className="fas fa-user-plus"></i>
            Create New Agent
          </h3>
          <form className="form-grid" onSubmit={createAgent}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                className="form-input"
                placeholder="Enter agent name"
                value={createForm.name}
                onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                className="form-input"
                placeholder="Enter email address"
                type="email"
                value={createForm.email}
                onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                className="form-input"
                placeholder="Enter password"
                type="password"
                value={createForm.password}
                onChange={(e) => setCreateForm({ ...createForm, password: e.target.value })}
                required
              />
            </div>
            <div className="full">
              <button className="btn btn-primary" type="submit">
                <i className="fas fa-user-plus"></i>
                Create Agent
              </button>
            </div>
          </form>
        </div>

        <div className="agents-section">
          {agents.length === 0 && (
            <div className="card empty-state">
              <div className="empty-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>No agents created</h3>
              <p>You haven&apos;t created any agents yet. Use the form above to create your first agent.</p>
            </div>
          )}

          {agents.length > 0 && (
            <div className="agents-grid">
              {agents.map((a) => (
                <div key={a._id} className="card agent-card">
                  <div className="agent-header">
                    <div className="agent-icon">
                      <i className="fas fa-user-tie"></i>
                    </div>
                    <div className="agent-info">
                      <h3>{a.name}</h3>
                      <p className="agent-email">{a.email}</p>
                      <span className="agent-role">{a.role}</span>
                    </div>
                  </div>

                  <form
                    className="assign-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      assign(a._id);
                    }}
                  >
                    <div className="form-group">
                      <label className="form-label">Assign Customer</label>
                      <select
                        className="form-select"
                        value={assignUserIds[a._id] ?? ''}
                        onChange={(e) =>
                          setAssignUserIds({ ...assignUserIds, [a._id]: e.target.value })
                        }
                        required
                      >
                        <option value="" disabled>
                          Select customer
                        </option>
                        {users.map((u) => (
                          <option key={u._id} value={u._id}>
                            {u.name} — {u.email}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button className="btn btn-primary" type="submit">
                      <i className="fas fa-user-plus"></i>
                      Assign User
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
