import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, formatDate, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import {
  MatNativeDateModule,
  MAT_DATE_FORMATS,
  DateAdapter,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { MyDateAdapter } from '../../../classes/my-date-adapter';
import { DataProviderService } from '../../../service/data-provider.service';

export const MY_DATE_FORMATS = {
  parse: {
    dateInput: 'DD-MM-YYYY',
  },
  display: {
    dateInput: 'DD-MM-YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'DD-MM-YYYY',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

interface PermissionModule {
  id: number;
  name: string;
}

interface PermissionGroup {
  name: string;
  modules: PermissionModule[];
}

@Component({
  selector: 'app-edit-user-management',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
  ],
  templateUrl: './edit-user-management.component.html',
  styleUrl: './edit-user-management.component.scss',
  providers: [
    { provide: DateAdapter, useClass: MyDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: MY_DATE_FORMATS },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
  ],
})
export class EditUserManagementComponent implements OnInit {
  userId!: number;
  user: any = { expiryDate: null };
  createdBy: any;
  isSubmitting = false;
  minDate: Date;

  // Keyed by moduleId, because module names can repeat (e.g. "Data")
  permissions: { [moduleId: number]: any } = {};
  permissionGroups: PermissionGroup[] = [];
  selectAllRows: { [groupName: string]: { [action: string]: boolean } } = {};
  originalModules: any[] = [];

  private mainActions: string[] = [
    'addPer',
    'editPer',
    'deletePer',
    'approvePer',
    'adminApprovePer',
  ];

  permissionActions: string[] = [
    ...this.mainActions,
    'viewPer',
    'exportExcel',
  ];

  currentPage = 0;
  searchText = '';
  statusIndex = 0;
  page = 0;
  size = 0;

  constructor(
    private route: ActivatedRoute,
    private dataprovider: DataProviderService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router,
  ) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    this.minDate = today;
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.createdBy = sessionStorage.getItem('userId');
    }

    this.userId = +this.route.snapshot.paramMap.get('userId')!;

    const queryParams = this.route.snapshot.queryParamMap;
    this.currentPage = Number(queryParams.get('currentPage')) || 1;
    this.searchText = queryParams.get('searchText') || '';
    this.statusIndex = Number(queryParams.get('statusIndex')) || 0;
    this.page = Number(queryParams.get('page')) || this.currentPage - 1;
    this.size = Number(queryParams.get('size')) || 5;

    this.getUserDetails();
  }

  getUserDetails(): void {
    this.dataprovider.getUserManagementDetailsById(this.userId).subscribe({
      next: (response: any) => {
        this.originalModules = response.module || [];

        this.user = {
          name: response.firstName,
          expiryDate: response.expiryDate || null,
          telephone:
            response.telephone && response.telephone !== 'NA'
              ? response.telephone
              : '',
          email: response.email,
          mobile: response.mobileNo,
          status: response.status,
          isAdmin: response.isAdmin === 'Y',
          permission: response.permission,
          permissionCheckbox: response.permission === 'Y',
          qcFlag: response.qcFlag,
        };

        this.permissions = this.mapPermissions(this.originalModules);
        this.permissionGroups = this.buildPermissionGroups(
          this.originalModules,
        );
        this.initializeSelectAllRows();
      },
      error: (err) => {
        console.error('Failed to fetch user details', err);
      },
    });
  }

  private buildPermissionGroups(modules: any[]): PermissionGroup[] {
    // Keys match the "type" value returned by the API
    const groupMap: { [type: number]: PermissionGroup } = {
      0: { name: 'Dashboard', modules: [] },
      1: { name: 'Masters', modules: [] },
      2: { name: 'Activity', modules: [] },
      3: { name: 'Reports', modules: [] },
    };

    modules.forEach((mod) => {
      groupMap[Number(mod.type)]?.modules.push({
        id: mod.moduleId,
        name: mod.name.trim(),
      });
    });

    return Object.keys(groupMap)
      .sort((a, b) => +a - +b)
      .map((key) => groupMap[+key])
      .filter((group) => group.modules.length > 0);
  }

  private mapPermissions(modules: any[]): { [moduleId: number]: any } {
    const perms: { [moduleId: number]: any } = {};

    modules.forEach((mod) => {
      perms[mod.moduleId] = {};
      this.permissionActions.forEach((action) => {
        perms[mod.moduleId][action] = mod[action] === 'Y';
      });
    });

    return perms;
  }

  private buildModulePermissions() {
    return this.originalModules.map((mod: any) => {
      const p = this.permissions[mod.moduleId];
      return {
        moduleId: mod.moduleId,
        addPer: p.addPer ? 'Y' : 'N',
        editPer: p.editPer ? 'Y' : 'N',
        deletePer: p.deletePer ? 'Y' : 'N',
        approvePer: p.approvePer ? 'Y' : 'N',
        adminApprovePer: p.adminApprovePer ? 'Y' : 'N',
        viewPer: p.viewPer ? 'Y' : 'N',
        exportExcel: p.exportExcel ? 'Y' : 'N',
      };
    });
  }

  initializeSelectAllRows(): void {
    this.selectAllRows = {};
    this.permissionGroups.forEach((group) => this.syncSelectAll(group));
  }

  private syncSelectAll(group: PermissionGroup): void {
    this.selectAllRows[group.name] = {};
    this.permissionActions.forEach((action) => {
      this.selectAllRows[group.name][action] = group.modules.every(
        (mod) => this.permissions[mod.id]?.[action],
      );
    });
  }

  // View Only follows the main actions of that one module
  private syncViewPermission(moduleId: number): void {
    const p = this.permissions[moduleId];
    p.viewPer = this.mainActions.some((a) => p[a]);
  }

  toggleGroupSelectAll(groupName: string, action: string): void {
    const group = this.permissionGroups.find((g) => g.name === groupName);
    if (!group) return;

    const isChecked = this.selectAllRows[groupName][action];

    group.modules.forEach((mod) => {
      this.permissions[mod.id][action] = isChecked;
      if (this.mainActions.includes(action)) {
        this.syncViewPermission(mod.id);
      }
    });

    this.syncSelectAll(group);
  }

  updateSelectAll(groupName: string, action: string, moduleId: number): void {
    const group = this.permissionGroups.find((g) => g.name === groupName);
    if (!group) return;

    if (this.mainActions.includes(action)) {
      this.syncViewPermission(moduleId);
    }

    this.syncSelectAll(group);
  }

  onAdminPermissionToggle(): void {
    this.user.permission = this.user.permissionCheckbox ? 'Y' : 'N';
  }

  onSubmit(): void {
    if (this.isSubmitting) return;

    if (!this.user.name || !/^[a-zA-Z\s]+$/.test(this.user.name.trim())) {
      this.showError('Please enter a valid Name.', 'Enter name');
      return;
    }

    if (!this.user.email) {
      this.showError('Please enter an Email address.', 'Enter email');
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(this.user.email)) {
      this.showError('Please enter a valid Email address.', 'Enter email');
      return;
    }

    if (!this.validateExpiryDate()) {
      return;
    }

    if (!this.user.mobile) {
      this.showError('Please enter a Mobile Number.', 'Enter mobile number');
      return;
    }

    if (!/^\d{10}$/.test(this.user.mobile)) {
      this.showError(
        'Please enter a valid 10-digit Mobile Number.',
        'Enter mobile number',
      );
      return;
    }

    // Set only after all validations pass
    this.isSubmitting = true;

    const userRequest = {
      userId: this.userId,
      firstName: this.user.name.trim(),
      mobileNo: this.user.mobile,
      email: this.user.email,
      // Local date, so IST does not shift it to the previous day
      expiryDate: formatDate(this.user.expiryDate, 'yyyy-MM-dd', 'en-US'),
      permission: this.user.permission,
      status: this.user.status,
      qcFlag: this.user.qcFlag,
      telephone: this.user.telephone,
      createdBy: this.createdBy,
      module: this.buildModulePermissions(),
    };

    this.dataprovider.saveUserManagementDetailsDetail(userRequest).subscribe({
      next: (res: any) => {
        this.isSubmitting = false;
        if (res.success) {
          alert(res.data);
          this.backToIndexPage();
        } else {
          alert('Update failed: ' + res.message);
        }
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('API Error:', err);
        const backendMessage =
          err?.error?.message || 'Failed to save user. Please try again.';
        alert('Update failed: ' + backendMessage);
      },
    });
  }

  private showError(message: string, placeholder: string): void {
    alert(message);
    document
      .querySelector<HTMLInputElement>(`input[placeholder="${placeholder}"]`)
      ?.focus();
  }

  validateExpiryDate(): boolean {
    if (!this.user.expiryDate) {
      this.showError('Please select a valid Expiry Date.', 'DD-MM-YYYY');
      return false;
    }

    const enteredDate = new Date(this.user.expiryDate);
    enteredDate.setHours(0, 0, 0, 0);

    if (enteredDate < this.minDate) {
      this.showError('Expiry Date cannot be a past date.', 'DD-MM-YYYY');
      return false;
    }

    return true;
  }

  onReset(): void {
    // Reload the saved values from the server
    this.getUserDetails();
  }

  backToIndexPage(): void {
    this.router.navigate(['/userManagement']);
  }

  allowOnlyLetters(event: KeyboardEvent): void {
    if (!/^[a-zA-Z\s]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    if (!/^[0-9]$/.test(event.key)) {
      event.preventDefault();
    }
  }

  allowOnlyDateChars(event: KeyboardEvent): void {
    const char = event.key;

    if (
      !/[0-9\-\/]/.test(char) &&
      !['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight'].includes(
        char,
      ) &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      event.preventDefault();
    }
  }
}