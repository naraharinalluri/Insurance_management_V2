import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../services/auth';
import { WorkspaceContextService } from '../../../core/interop/legacy/workspace-context.service';
import { PolicyListWidgetComponent } from '../../../widgets/policy-list/policy-list-widget';
import { PolicySummaryWidgetComponent } from '../../../widgets/policy-summary/policy-summary-widget';

@Component({
  selector: 'app-interop-demo',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    PolicyListWidgetComponent,
    PolicySummaryWidgetComponent,
  ],
  templateUrl: './interop-demo.html',
  styleUrl: './interop-demo.scss',
})
export class InteropDemoComponent implements OnInit, OnDestroy {
  activity: string[] = [];
  private sub?: Subscription;

  constructor(
    public authService: AuthService,
    private workspaceContext: WorkspaceContextService
  ) {}

  ngOnInit(): void {
    this.sub = this.workspaceContext.activity$.subscribe((entries: string[]) => {
      this.activity = entries;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  clearLog(): void {
    this.workspaceContext.clearActivity();
  }
}
