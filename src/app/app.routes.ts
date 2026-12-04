import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { EmployeeFormComponent } from './employee/employee-form/employee-form';
import { EmployeeListComponent } from './employee/employee-list/employee-list';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'employee/form', component: EmployeeFormComponent },
  { path: 'employee/form/:id', component: EmployeeFormComponent },
  { path: 'employees', component: EmployeeListComponent },
  { path: '**', redirectTo: 'login' }
];