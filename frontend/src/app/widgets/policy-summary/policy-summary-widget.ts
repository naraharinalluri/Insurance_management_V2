import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, switchMap, of } from 'rxjs';
import { PolicyService, PolicyProduct } from '../../services/policy';
import { WorkspaceContextService } from '../../core/interop/legacy/workspace-context.service';

@Component({
  selector: 'app-policy-summary-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './policy-summary-widget.html',
  styleUrl: './policy-summary-widget.scss',
})
export class PolicySummaryWidgetComponent implements OnInit, OnDestroy {
  policy: PolicyProduct | null = null;
  loading = false;
  contextTrail = '';
  private sub?: Subscription;

  constructor(
    private policyService: PolicyService,
    private workspaceContext: WorkspaceContextService
  ) {}

  ngOnInit(): void {
    // @legacy-interop: select(selectedPolicyId) — convert to fdc3.addContextListener in React
    this.sub = this.workspaceContext
      .select((s) => s.selectedPolicyId)
      .pipe(
        switchMap((policyId) => {
          if (!policyId) {
            this.contextTrail = '';
            return of(null);
          }
          this.loading = true;
          const state = this.workspaceContext.getState();
          this.contextTrail = `selectedPolicyId = "${policyId}"`;
          return this.policyService.getPolicyProductById(policyId);
        })
      )
      .subscribe({
        next: (policy) => {
          this.policy = policy;
          this.loading = false;
        },
        error: () => {
          this.policy = null;
          this.loading = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
