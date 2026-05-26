export type WorkspaceContextAction =
  | { type: 'SET_SELECTED_POLICY'; policyId: string; policyCode?: string; policyTitle?: string }
  | { type: 'CLEAR_SELECTED_POLICY' };

export interface WorkspaceContextState {
  selectedPolicyId: string | null;
  selectedPolicyCode: string | null;
  selectedPolicyTitle: string | null;
}

export const initialWorkspaceContextState: WorkspaceContextState = {
  selectedPolicyId: null,
  selectedPolicyCode: null,
  selectedPolicyTitle: null,
};
