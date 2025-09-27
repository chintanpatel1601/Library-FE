import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  private get canUseStorage() {
    return isPlatformBrowser(this.platformId) && typeof localStorage !== 'undefined';
  }

  get isLoggedIn() {
    return this.canUseStorage && !!localStorage.getItem('token');
  }

  get role() {
    return this.canUseStorage ? (localStorage.getItem('role') || '') : '';
  }

  logout() {
    if (this.canUseStorage) localStorage.clear();
  }
}
