
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

export interface Department {
  id: number;
  name: string;
  code: string;
  hod: string;
}

interface DepartmentResponse {
  id: number;
  name: string;
  code: string;
  headOfDepartment: string;
}

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'http://localhost:8080/api/departments';

  departments: Department[] = [];

  constructor(private http: HttpClient) {}

  getDepartments(): Observable<Department[]> {
    return this.http.get<DepartmentResponse[]>(this.apiUrl).pipe(
      map(departments =>
        departments.map(department => ({
          id: department.id,
          name: department.name,
          code: department.code,
          hod: department.headOfDepartment
        }))
      ),
      tap(data => {
        this.departments = data;
      })
    );
  }

  addDepartment(department: Department): Observable<DepartmentResponse> {
    return this.http.post<DepartmentResponse>(this.apiUrl, {
      name: department.name,
      code: department.code,
      headOfDepartment: department.hod
    });
  }

  updateDepartment(department: Department): Observable<DepartmentResponse> {
    return this.http.put<DepartmentResponse>(
      `${this.apiUrl}/${department.id}`,
      {
        name: department.name,
        code: department.code,
        headOfDepartment: department.hod
      }
    );
  }

  deleteDepartment(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}
