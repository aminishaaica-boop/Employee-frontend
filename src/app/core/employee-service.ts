import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './auth-service';


@Injectable({ providedIn: 'root' })
export class EmployeeService {
  constructor(private http: HttpClient) {}

  getAll() { return this.http.get<any[]>(`${API_URL}/employees`); }
  get(id: number) { return this.http.get<any>(`${API_URL}/employees/${id}`); }
  create(e: any) { return this.http.post<any>(`${API_URL}/employees`, e); }
  update(id: number, e: any) { return this.http.put<any>(`${API_URL}/employees/${id}`, e); }
  delete(id: number) { return this.http.delete<any>(`${API_URL}/employees/${id}`); }
  getDepartments() { return this.http.get<any[]>(`${API_URL}/departments`); }
}