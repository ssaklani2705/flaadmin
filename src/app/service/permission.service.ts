import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private readonly actions = [
    'addPer',
    'editPer',
    'deletePer',
    'approvePer',
    'adminApprovePer',
    'viewPer',
    'exportExcel',
  ];

  // With an action, that right is required. Without one, any right is enough.
  hasAccess(moduleIds: number[], action?: string): boolean {
    try {
      const modules = JSON.parse(sessionStorage.getItem('modules') || '[]');
      const required = action ? [action] : this.actions;

      return modules.some(
        (m: any) =>
          moduleIds.includes(m.moduleId) && required.some((a) => m[a] === 'Y'),
      );
    } catch {
      return false;
    }
  }
}