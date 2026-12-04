import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/auth-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
  <nav class="navbar navbar-expand-lg navbar-dark shadow-sm" style="background:linear-gradient(90deg,#4f46e5,#7c3aed)">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" routerLink="/employee/form">
        <svg width="34" height="34" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="10" fill="#fff"/>
          <path d="M10 28V12h5l10 11V12h5v16h-5L15 17v11z" fill="#4f46e5"/>
        </svg>
        TechNova
      </a>
      <div class="d-flex align-items-center w-100">
        <ul class="navbar-nav flex-row me-auto ms-4 gap-3">
          <li class="nav-item"><a class="nav-link" routerLink="/employee/form" routerLinkActive="active fw-semibold">Form</a></li>
          <li class="nav-item"><a class="nav-link" routerLink="/employees" routerLinkActive="active fw-semibold">List</a></li>
        </ul>
        <span class="text-white me-3">Hi, {{ auth.username }}</span>
        <button class="btn btn-light btn-sm" (click)="logout()">Logout</button>
      </div>
    </div>
  </nav>`
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router, private toastr: ToastrService) {}

  logout() {
    this.auth.logout();
    this.toastr.info('Logged out successfully');
    this.router.navigate(['/login']);
  }
}