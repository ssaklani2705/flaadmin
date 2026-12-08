import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-welcome',
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss',
})
export class WelcomeComponent implements OnInit {
  userName = '';
  greeting = '';
  today = new Date();

  // Change the routes to match your app.routes.ts
  quickLinks = [
    {
      title: 'User Management',
      description: 'Add users and manage their rights and permissions.',
      icon: 'group',
      route: '/userManagement',
    },
    {
      title: 'Bank',
      description: 'View and maintain bank master records.',
      icon: 'account_balance',
      route: '/bank',
    },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    const hour = this.today.getHours();
    this.greeting =
      hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    if (isPlatformBrowser(this.platformId)) {
      // Use the key your login screen saves the name under
      this.userName = sessionStorage.getItem('username') || '';
    }
  }
}