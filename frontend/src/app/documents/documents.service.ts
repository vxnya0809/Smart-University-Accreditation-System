
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DocumentRecord {
  id: number;
  title: string;
  department: string;
  criterion: string;
  fileName: string;
  storedFileName: string;
  submissionDate: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class DocumentsService {

  private apiUrl = 'http://localhost:8080/api/documents';

  constructor(private http: HttpClient) {}

  getDocuments(): Observable<DocumentRecord[]> {
    return this.http.get<DocumentRecord[]>(this.apiUrl);
  }

  uploadDocument(formData: FormData): Observable<DocumentRecord> {
    return this.http.post<DocumentRecord>(
      `${this.apiUrl}/upload`,
      formData
    );
  }

  updateDocument(
    id: number,
    document: DocumentRecord
  ): Observable<DocumentRecord> {
    return this.http.put<DocumentRecord>(
      `${this.apiUrl}/${id}`,
      document
    );
  }

  deleteDocument(id: number): Observable<string> {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      { responseType: 'text' }
    );
  }

  downloadDocument(id: number): string {
    return `${this.apiUrl}/download/${id}`;
  }
}
