import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, distinctUntilChanged, map } from 'rxjs';
import {
  WorkspaceContextAction,
  WorkspaceContextState,
  initialWorkspaceContextState,
} from './workspace-context.types';

/**
 * Legacy in-process shared store for cross-widget context.
 * @legacy-interop — React conversion replaces this with fdc3.broadcast / addContextListener.
 */
@Injectable({ providedIn: 'root' })
export class WorkspaceContextService {
  private readonly stateSubject = new BehaviorSubject<WorkspaceContextState>(
    initialWorkspaceContextState
  );

  readonly state$ = this.stateSubject.asObservable();

  private readonly activitySubject = new BehaviorSubject<string[]>([]);
  readonly activity$ = this.activitySubject.asObservable();

  getState(): WorkspaceContextState {
    return this.stateSubject.value;
  }

  dispatch(action: WorkspaceContextAction): void {
    const prev = this.stateSubject.value;
    let next = prev;

    switch (action.type) {
      case 'SET_SELECTED_POLICY':
        next = {
          selectedPolicyId: action.policyId,
          selectedPolicyCode: action.policyCode ?? null,
          selectedPolicyTitle: action.policyTitle ?? null,
        };
        this.log(
          `workspaceContext.dispatch({ type: 'SET_SELECTED_POLICY', policyId: '${action.policyId}' })`
        );
        break;
      case 'CLEAR_SELECTED_POLICY':
        next = initialWorkspaceContextState;
        this.log(`workspaceContext.dispatch({ type: 'CLEAR_SELECTED_POLICY' })`);
        break;
    }

    if (next !== prev) {
      this.stateSubject.next(next);
    }
  }

  select<T>(selector: (state: WorkspaceContextState) => T): Observable<T> {
    return this.state$.pipe(map(selector), distinctUntilChanged());
  }

  clearActivity(): void {
    this.activitySubject.next([]);
  }

  private log(message: string): void {
    const stamp = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const entries = [`[${stamp}] ${message}`, ...this.activitySubject.value].slice(0, 40);
    this.activitySubject.next(entries);
  }
}
