
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

export interface Criterion {
  id: number;
  name: string;
  category: string;
  applicability: string;
  department: string;
  description: string;
  status: string;
}

interface CriterionResponse {
  id: number;
  name: string;
  category: string;
  applicability: string;
  department: string;
  description: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class CriteriaService {

  private apiUrl = 'http://localhost:8080/api/criteria';

  criteria: Criterion[] = [];

  constructor(private http: HttpClient) {}

  getCriteria(): Observable<Criterion[]> {
    return this.http.get<CriterionResponse[]>(this.apiUrl).pipe(
      map(data => data.map(item => ({
        id: item.id,
        name: item.name,
        category: item.category,
        applicability: item.applicability,
        department: item.department,
        description: item.description,
        status: item.status
      }))),
      tap(data => {
        this.criteria = data;
      })
    );
  }

  addCriterion(criterion: Criterion): Observable<CriterionResponse> {
    return this.http.post<CriterionResponse>(this.apiUrl, {
      name: criterion.name,
      category: criterion.category,
      applicability: criterion.applicability,
      department: criterion.department,
      description: criterion.description,
      status: criterion.status
    });
  }

  updateCriterion(criterion: Criterion): Observable<CriterionResponse> {
    return this.http.put<CriterionResponse>(
      `${this.apiUrl}/${criterion.id}`,
      {
        name: criterion.name,
        category: criterion.category,
        applicability: criterion.applicability,
        department: criterion.department,
        description: criterion.description,
        status: criterion.status
      }
    );
  }

  deleteCriterion(id: number): Observable<string> {
    return this.http.delete(this.apiUrl + '/' + id, {
      responseType: 'text'
    });
  }
}
