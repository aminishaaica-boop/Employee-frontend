import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { AuthService } from '../core/auth-service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="d-flex align-items-center justify-content-center min-vh-100"
       style="background:linear-gradient(135deg,#4f46e5,#7c3aed 55%,#ec4899)">
    <form class="card border-0 shadow-lg p-4 p-md-5" style="width:100%;max-width:420px;border-radius:20px"
          [formGroup]="form" (ngSubmit)="login()" novalidate>
      <div class="text-center mb-4">
        <svg width="60" height="60" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="10" fill="#4f46e5"/>
          <path d="M10 28V12h5l10 11V12h5v16h-5L15 17v11z" fill="#fff"/>
        </svg>
        <h3 class="mt-3 mb-0 fw-bold">Welcome Back</h3>
        <small class="text-muted">Login to TechNova Employee Portal</small>
      </div>

      <div class="mb-3">
        <label class="form-label">Username</label>
        <input class="form-control form-control-lg" formControlName="username" placeholder="admin"
               [class.is-invalid]="f['username'].invalid && f['username'].touched" />
        <div class="invalid-feedback">Username is required</div>
      </div>

      <div class="mb-4">
        <label class="form-label">Password</label>
        <input type="password" class="form-control form-control-lg" formControlName="password" placeholder="••••••••"
               [class.is-invalid]="f['password'].invalid && f['password'].touched" />
        <div class="invalid-feedback">Password is required</div>
      </div>

      <button class="btn btn-primary btn-lg w-100" [disabled]="loading">
        <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>Login
      </button>
    </form>
  </div>`
})
export class LoginComponent {
  loading = false;
  form;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private toastr: ToastrService) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  get f() { return this.form.controls; }

  login() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const { username, password } = this.form.value;

    this.auth.login(username!, password!).subscribe({
      next: () => {
        this.toastr.success('Login successful');
        this.router.navigate(['/employee/form']);
      },
      error: e => {
        this.loading = false;
        this.toastr.error(typeof e.error === 'string' ? e.error : 'Login failed');
      }
    });
  }
}