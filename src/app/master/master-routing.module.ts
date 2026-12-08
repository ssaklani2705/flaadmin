import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ViewUserComponent } from './view-user/view-user.component';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { IndexComponent } from './index/index.component';
import { DashboardComponent } from '../master/Dashboard/dashboard/dashboard.component';
import { BankIndexComponent } from './bank/bank-index/bank-index.component';
import { ViewBankComponent } from './bank/view-bank/view-bank.component';
import { EditBankComponent } from './bank/edit-bank/edit-bank.component';
import { AddBankComponent } from './bank/add-bank/add-bank.component';
import { GalleryIndexComponent } from './gallery/gallery-index/gallery-index.component';
import { AddGalleryComponent } from './gallery/add-gallery/add-gallery.component';
import { ViewGalleryComponent } from './gallery/view-gallery/view-gallery.component';
import { RegulatoryLinkIndexComponent } from './regulatorylinks/regulatory-link-index/regulatory-link-index.component';
import { EditGalleryComponent } from './gallery/edit-gallery/edit-gallery.component';
import { AddRegulatoryLinkComponent } from './regulatorylinks/add-regulatory-link/add-regulatory-link.component';
import { EditRegulatoryLinkComponent } from './regulatorylinks/edit-regulatory-link/edit-regulatory-link.component';
import { ViewRegulatoryLinkComponent } from './regulatorylinks/view-regulatory-link/view-regulatory-link.component';
import { EventAndWebinarIndexComponent } from './EventsAndWebinar/event-and-webinar-index/event-and-webinar-index.component';
import { AddEventAndWebinarComponent } from './EventsAndWebinar/add-event-and-webinar/add-event-and-webinar.component';
import { ViewEventAndWebinarComponent } from './EventsAndWebinar/view-event-and-webinar/view-event-and-webinar.component';
import { EditEventAndWebinarComponent } from './EventsAndWebinar/edit-event-and-webinar/edit-event-and-webinar.component';
import { MaillogReportComponent } from '../Reports/maillog-report/maillog-report.component';
import { AccessReportComponent } from '../Reports/access-report/access-report.component';
import { KnowledgeSharingIndexComponent } from './KnowledgeSharing/knowledge-sharing-index/knowledge-sharing-index.component';
import { AddKnowledgeSharingComponent } from './KnowledgeSharing/add-knowledge-sharing/add-knowledge-sharing.component';
import { EditKnowledgeSharingComponent } from './KnowledgeSharing/edit-knowledge-sharing/edit-knowledge-sharing.component';
import { ViewKnowledgeSharingComponent } from './KnowledgeSharing/view-knowledge-sharing/view-knowledge-sharing.component';
import { UserManagementIndexComponent } from '../pages/UserManagement/user-management-index/user-management-index.component';
import { UserManagementViewComponent } from '../pages/UserManagement/user-management-view/user-management-view.component';
import { AddUserManagementComponent } from '../pages/UserManagement/add-user-management/add-user-management.component';
import { EditUserManagementComponent } from '../pages/UserManagement/edit-user-management/edit-user-management.component';
import { ForgetPasswordComponent } from '../pages/forget-password/forget-password.component';
import { CommitteeMembersComponent } from './CommitteeMembers/committee-members/committee-members.component';
import { ViewCommitteeMembersComponent } from './CommitteeMembers/view-committee-members/view-committee-members.component';
import { AddCommitteeMembersComponent } from './CommitteeMembers/add-committee-members/add-committee-members.component';
import { GalleryGroupIndexComponent } from './GalleryGroup/gallery-group-index/gallery-group-index.component';
import { AddGalleryGroupComponent } from './GalleryGroup/add-gallery-group/add-gallery-group.component';
import { ViewGalleryGroupComponent } from './GalleryGroup/view-gallery-group/view-gallery-group.component';
// import { AddDataComponent } from './CommitteeMembers/add-data/add-data.component';

import { DataIndexAdminComponent } from './data-index-admin/data-index-admin/data-index-admin.component';
import { DataIndexAdminViewComponent } from './data-index-admin/data-index-admin-view/data-index-admin-view.component';
import { Loan3dFraudDashboardComponent } from '../Reports/loan3d-fraud-dashboard/loan3d-fraud-dashboard.component';
import { WelcomeComponent } from '../pages/welcome/welcome.component';
import { moduleGuard } from '../service/module.guard';

const routes: Routes = [
  // { path: 'forgot-password', component: ForgetPasswordComponent },
  { path: 'committeeMembers', component: CommitteeMembersComponent },
  {
    path: 'viewCommitteeMembers/:committeeId',
    component: ViewCommitteeMembersComponent,
    data: { renderMode: 'csr' },
  },
  { path: 'addCommitteeMembers', component: AddCommitteeMembersComponent },
  {
    path: 'addCommitteeMembers/:committeeId',
    component: AddCommitteeMembersComponent,
    data: { renderMode: 'csr' },
  },

  //User Management
  {
    path: 'userManagement',
    component: UserManagementIndexComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [9] },
  },
  {
    path: 'addUserManagement',
    component: AddUserManagementComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [9], action: 'addPer' },
  },
  {
    path: 'viewUserManagement/:userId',
    component: UserManagementViewComponent,
    canActivate: [moduleGuard],
    data: { renderMode: 'csr', moduleIds: [9] },
  },
  {
    path: 'editUserManagement/:userId',
    component: EditUserManagementComponent,
    canActivate: [moduleGuard],
    data: { renderMode: 'csr', moduleIds: [9], action: 'editPer' },
  },

  //Dashboard
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [14] },
  },
  { path: 'welcome', component: WelcomeComponent },

  // Bank User
  {
    path: 'view-user/:userId',
    component: ViewUserComponent,
    data: { renderMode: 'csr' }, // Force client-side rendering
  },
  { path: 'addUser', component: AddUserComponent },
  {
    path: 'editUser/:bankUserId',
    component: EditUserComponent,
    data: { renderMode: 'csr' }, // Force client-side rendering
  },
  { path: 'bankuser', component: IndexComponent },
  // { path: 'dashboard', component: DashboardComponent },

  // Bank
  {
    path: 'bank',
    component: BankIndexComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [1] },
  },
  {
    path: 'view-bank/:bankId',
    component: ViewBankComponent,
    canActivate: [moduleGuard],
    data: { renderMode: 'csr', moduleIds: [1] },
  },
  {
    path: 'edit-bank/:bankId',
    component: EditBankComponent,
    canActivate: [moduleGuard],
    data: { renderMode: 'csr', moduleIds: [1], action: 'editPer' },
  },
  {
    path: 'add-bank',
    component: AddBankComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [1], action: 'addPer' },
  },

  //Gallery
  { path: 'gallery', component: GalleryIndexComponent },
  { path: 'addGallery', component: AddGalleryComponent },
  {
    path: 'viewGallery/:galleryId',
    component: ViewGalleryComponent,
    data: { renderMode: 'csr' },
  },
  {
    path: 'edit-gellery/:galleryId',
    component: EditGalleryComponent,
    data: { renderMode: 'csr' },
  },

  // Regulatory Links
  { path: 'regulatorylinks', component: RegulatoryLinkIndexComponent },
  { path: 'addRegulatorylinks', component: AddRegulatoryLinkComponent },
  {
    path: 'edit-regulatorylinks/:linkId',
    component: EditRegulatoryLinkComponent,
    data: { renderMode: 'csr' }, // Force client-side rendering
  },
  {
    path: 'view-regulatorylinks/:linkId',
    component: ViewRegulatoryLinkComponent,
    data: { renderMode: 'csr' }, // Force client-side rendering
  },

  //EventsAndWebinar

  { path: 'eventsandwebinar', component: EventAndWebinarIndexComponent },
  { path: 'addEventsAndWebinar', component: AddEventAndWebinarComponent },
  {
    path: 'viewEventsAndWebinar/:eventId',
    component: ViewEventAndWebinarComponent,
    data: { renderMode: 'csr' },
  },
  {
    path: 'editEventsAndWebinar/:eventId',
    component: EditEventAndWebinarComponent,
    data: { renderMode: 'csr' },
  },

  //Knowledge Sharing
  { path: 'knowledgesharing', component: KnowledgeSharingIndexComponent },
  { path: 'addKnowledgeSharing', component: AddKnowledgeSharingComponent },
  {
    path: 'editKnowledgeSharing/:knowledgeId',
    component: EditKnowledgeSharingComponent,
    data: { renderMode: 'csr' },
  },
  {
    path: 'viewKnowledgeSharing/:knowledgeId',
    component: ViewKnowledgeSharingComponent,
    data: { renderMode: 'csr' },
  },

  //Gallery Group
  { path: 'gallery-group-index', component: GalleryGroupIndexComponent },
  { path: 'add-gallery-group', component: AddGalleryGroupComponent },
  {
    path: 'edit-gallery-group/:groupId',
    component: AddGalleryGroupComponent,
    data: { renderMode: 'csr' },
  },
  {
    path: 'view-gallery-group/:groupId',
    component: ViewGalleryGroupComponent,
    data: { renderMode: 'csr' },
  },

  //Maillog Report
  {
    path: 'maillogreport',
    component: MaillogReportComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [7] },
  },
  { path: 'loan3dfrauddashboard', component: Loan3dFraudDashboardComponent },
  

  //Access Report
  {
    path: 'accessreport',
    component: AccessReportComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [8] },
  },

  {
    path: 'data-index',
    component: DataIndexAdminComponent,
    canActivate: [moduleGuard],
    data: { moduleIds: [2, 12] },
  },

  {
    path: 'view-data-index/:dataId',
    component: DataIndexAdminViewComponent,
    canActivate: [moduleGuard],
    data: { renderMode: 'csr', moduleIds: [2, 12] },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MasterRoutingModule {}