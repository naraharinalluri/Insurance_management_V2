# Legacy Interop Layer

Angular widgets communicate through `WorkspaceContextService` — a tightly-coupled,
in-process shared store (analogous to Redux dispatch/select).

## React / FDC3 conversion target

| Legacy (Angular) | FDC3 (React) |
|------------------|--------------|
| `workspaceContext.dispatch({ type: 'SET_SELECTED_POLICY', ... })` | `fdc3.broadcast({ type: 'fdc3.contact', id: { policyId, code } })` |
| `workspaceContext.select(s => s.selectedPolicyId)` | `fdc3.addContextListener('fdc3.contact', handler)` |

See widget `*.fdc3-target.json` manifests for agent conversion contracts.
