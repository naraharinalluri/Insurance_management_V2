import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PolicyService, PolicyProduct } from '../../services/policy';
import { WorkspaceContextService } from '../../core/interop/legacy/workspace-context.service';

@Component({
  selector: 'app-policy-list-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './policy-list-widget.html',
  styleUrl: './policy-list-widget.scss',
})
export class PolicyListWidgetComponent implements OnInit {
  policies: PolicyProduct[] = [];
  loading = true;
  error = '';
  selectedPolicyId: string | null = null;

  constructor(
    private policyService: PolicyService,
    private workspaceContext: WorkspaceContextService
  ) {}

  ngOnInit(): void {
    this.workspaceContext.select((s) => s.selectedPolicyId).subscribe((id) => {
      this.selectedPolicyId = id;
    });
    this.loadPolicies();
  }

  loadPolicies(): void {
    this.loading = true;
    this.policyService.getPolicyProducts().subscribe({
      next: (policies) => {
        this.policies = policies;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load policies.';
        this.loading = false;
      },
    });
  }

  selectPolicy(policy: PolicyProduct): void {
    // @legacy-interop: SET_SELECTED_POLICY — convert to fdc3.broadcast in React
    this.workspaceContext.dispatch({
      type: 'SET_SELECTED_POLICY',
      policyId: policy._id,
      policyCode: policy.code,
      policyTitle: policy.title,
    });
  }
}
