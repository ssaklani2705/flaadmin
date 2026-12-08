import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { LayoutComponent } from './pages/layout/layout.component';
import { AuthGuard } from './service/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'forgot-password', component: ForgetPasswordComponent },
  { path: 'IBAESG', component: LayoutComponent, canActivate: [AuthGuard] },

  // All logged-in pages. Module rights are checked in MasterRoutingModule.
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadChildren: () =>
          import('./master/master/master.module').then((m) => m.MasterModule),
      },
    ],
  },

  { path: '**', redirectTo: 'login' },
];