import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NavbarComponent } from '../../layout/navbar/navbar';
import { ToastrService } from '@iqx-limited/ngx-toastr';
import { EmployeeService } from '../../core/employee-service';


@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent],
  template: `
  <app-navbar></app-navbar>
  <div class="container py-4" style="max-width:900px">
    <form class="card border-0 shadow p-4 p-md-5" style="border-radius:20px" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <div class="text-center mb-4">
        <h3 class="fw-bold mb-1">{{ editId ? 'Edit Employee' : 'Employee Registration' }}</h3>
        <small class="text-muted">Fill in the details and press submit</small>
      </div>

      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label">Employee Name</label>
          <input class="form-control" formControlName="employeeName" placeholder="John"
                 [class.is-invalid]="bad('employeeName')" />
          <div class="invalid-feedback">Enter a valid name</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Employee ID</label>
          <input class="form-control" formControlName="employeeCode" placeholder="EMP001"
                 [class.is-invalid]="bad('employeeCode')" />
          <div class="invalid-feedback">Employee ID is required</div>
        </div>

        <div class="col-md-6">
          <label class="form-label d-block">Gender</label>
          <div class="form-check form-check-inline" *ngFor="let g of genders">
            <input class="form-check-input" type="radio" formControlName="gender" [value]="g" [id]="'g'+g" />
            <label class="form-check-label" [for]="'g'+g">{{ g }}</label>
          </div>
          <div class="text-danger small" *ngIf="bad('gender')">Select gender</div>
        </div>
        <div class="col-md-6">
          <label class="form-label d-block">Employment Type</label>
          <div class="form-check form-check-inline" *ngFor="let t of types">
            <input class="form-check-input" type="radio" formControlName="employmentType" [value]="t" [id]="'t'+t" />
            <label class="form-check-label" [for]="'t'+t">{{ t }}</label>
          </div>
          <div class="text-danger small" *ngIf="bad('employmentType')">Select employment type</div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" formControlName="email" placeholder="john@gmail.com"
                 [class.is-invalid]="bad('email')" />
          <div class="invalid-feedback">Enter a valid email</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Phone Number</label>
          <input class="form-control" formControlName="phoneNumber" maxlength="10" placeholder="9876543210"
                 [class.is-invalid]="bad('phoneNumber')" />
          <div class="invalid-feedback">Enter 10 digit number</div>
        </div>

        <div class="col-md-6">
          <label class="form-label">Department</label>
          <select class="form-select" formControlName="departmentId" [class.is-invalid]="bad('departmentId')">
            <option [ngValue]="null" disabled>Select department</option>
            <option *ngFor="let d of departments" [ngValue]="d.id">{{ d.name }}</option>
          </select>
          <div class="invalid-feedback">Select a department</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Designation</label>
          <input class="form-control" formControlName="designation" placeholder="Developer"
                 [class.is-invalid]="bad('designation')" />
          <div class="invalid-feedback">Designation is required</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Joining Date</label>
          <input type="date" class="form-control" formControlName="joiningDate" [class.is-invalid]="bad('joiningDate')" />
          <div class="invalid-feedback">Joining date is required</div>
        </div>
        <div class="col-md-6">
          <label class="form-label">Salary (₹)</label>
          <input type="number" class="form-control" formControlName="salary" placeholder="25000"
                 [class.is-invalid]="bad('salary')" />
          <div class="invalid-feedback">Enter a valid salary</div>
        </div>
      </div>

      <h5 class="mt-4 mb-3 text-primary">Address</h5>
      <div class="row g-3" formGroupName="address">
        <div class="col-12">
          <label class="form-label">Street</label>
          <input class="form-control" formControlName="street" placeholder="Street / Door no."
                 [class.is-invalid]="bad('address.street')" />
          <div class="invalid-feedback">Street is required</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">City</label>
          <input class="form-control" formControlName="city" placeholder="Kanyakumari"
                 [class.is-invalid]="bad('address.city')" />
          <div class="invalid-feedback">City is required</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">State</label>
          <select class="form-select" formControlName="state" [class.is-invalid]="bad('address.state')">
            <option value="" disabled>Select state</option>
            <option *ngFor="let s of states" [value]="s">{{ s }}</option>
          </select>
          <div class="invalid-feedback">State is required</div>
        </div>
        <div class="col-md-4">
          <label class="form-label">Pincode</label>
          <input class="form-control" formControlName="pincode" maxlength="6" placeholder="629001"
                 [class.is-invalid]="bad('address.pincode')" />
          <div class="invalid-feedback">Enter 6 digit pincode</div>
        </div>
      </div>

      <div class="d-flex gap-2 mt-4">
        <button type="submit" class="btn btn-primary px-4" [disabled]="saving">
          <span *ngIf="saving" class="spinner-border spinner-border-sm me-2"></span>Submit
        </button>
        <button type="button" class="btn btn-outline-secondary" (click)="cancel()">Cancel</button>
      </div>
    </form>
  </div>`
})
export class EmployeeFormComponent implements OnInit {
  genders = ['Male', 'Female', 'Other'];
  types = ['Full-time', 'Part-time', 'Contract'];
  states = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Delhi'];
  departments: any[] = [];
  editId: number | null = null;
  saving = false;

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private svc: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) {
    this.form = this.fb.group({
      employeeName: ['', [Validators.required, Validators.minLength(2)]],
      employeeCode: ['', Validators.required],
      gender: ['', Validators.required],
      employmentType: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      departmentId: [null as number | null, Validators.required],
      designation: ['', Validators.required],
      joiningDate: ['', Validators.required],
      salary: [null as number | null, [Validators.required, Validators.min(1)]],
      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        pincode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
      })
    });
  }

  ngOnInit(): void {
    this.svc.getDepartments().subscribe({
      next: d => this.departments = d,
      error: () => this.toastr.error('Unable to load departments')
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = +id;
      this.svc.get(this.editId).subscribe({
        next: e => this.form.patchValue({ ...e, joiningDate: e.joiningDate.substring(0, 10) }),
        error: () => { this.toastr.error('Employee not found'); this.router.navigate(['/employees']); }
      });
    }
  }

  bad(path: string) {
    const c = this.form.get(path)!;
    return c.invalid && (c.touched || c.dirty);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastr.warning('Please fill all required fields');
      return;
    }
    this.saving = true;
    const payload: any = this.form.value;

    const req = this.editId
      ? this.svc.update(this.editId, { ...payload, id: this.editId })
      : this.svc.create(payload);

    req.subscribe({
      next: () => {
        this.toastr.success(this.editId ? 'Employee updated successfully' : 'Employee added successfully');
        this.router.navigate(['/employees']);
      },
      error: e => {
        this.saving = false;
        this.toastr.error(typeof e.error === 'string' ? e.error : 'Something went wrong');
      }
    });
  }

  cancel() { this.router.navigate(['/employees']); }
}