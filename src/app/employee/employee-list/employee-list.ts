import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../layout/navbar/navbar';
import { EmployeeService } from '../../core/employee-service';
import { ToastrService } from '@iqx-limited/ngx-toastr';


@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  template: `
  <app-navbar></app-navbar>
  <div class="container-fluid py-4 px-md-5">
    <div class="card border-0 shadow" style="border-radius:20px">
      <div class="card-body p-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h4 class="fw-bold mb-0">Employee List</h4>
          <button class="btn btn-primary" (click)="add()">+ Add</button>
        </div>

        <div class="table-responsive">
          <table class="table table-hover align-middle text-nowrap">
            <thead class="table-light">
              <tr>
                <th>#</th><th>ID</th><th>Name</th><th>Gender</th><th>Email</th><th>Phone</th>
                <th>Department</th><th>Designation</th><th>Type</th><th>Joined</th>
                <th>Salary</th><th>City</th><th class="text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let e of employees; let i = index">
                <td>{{ i + 1 }}</td>
                <td>{{ e.employeeCode }}</td>
                <td>{{ e.employeeName }}</td>
                <td>{{ e.gender }}</td>
                <td>{{ e.email }}</td>
                <td>{{ e.phoneNumber }}</td>
                <td><span class="badge bg-primary-subtle text-primary-emphasis">{{ e.departmentName }}</span></td>
                <td>{{ e.designation }}</td>
                <td>{{ e.employmentType }}</td>
                <td>{{ e.joiningDate | date:'dd MMM yyyy' }}</td>
                <td>{{ e.salary | currency:'INR':'symbol':'1.0-0' }}</td>
                <td>{{ e.address?.city }}</td>
                <td class="text-center">
                  <button class="btn btn-sm btn-outline-primary me-2" (click)="edit(e)">Edit</button>
                  <button class="btn btn-sm btn-outline-danger" (click)="remove(e)">Delete</button>
                </td>
              </tr>
              <tr *ngIf="!employees.length">
                <td colspan="13" class="text-center text-muted py-4">No employees found. Click Add to create one.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>`
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];

  constructor(
    private svc: EmployeeService,
    private router: Router,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void { this.load(); }

  load() {
    this.svc.getAll().subscribe({
      next: r => {
        this.employees = r;
        this.cdr.detectChanges();      // redraw the table
      },
      error: e => this.toastr.error(typeof e.error === 'string' ? e.error : 'Unable to load employees')
    });
  }

  add() { this.router.navigate(['/employee/form']); }
  edit(e: any) { this.router.navigate(['/employee/form', e.id]); }

  remove(e: any) {
    if (!confirm(`Delete ${e.employeeName}?`)) return;
    this.svc.delete(e.id).subscribe({
      next: () => { this.toastr.success('Employee deleted successfully'); this.load(); },
      error: err => this.toastr.error(typeof err.error === 'string' ? err.error : 'Delete failed')
    });
  }
}