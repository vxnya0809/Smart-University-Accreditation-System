

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface Department {
  id: number;
  name: string;
  code: string;
  headOfDepartment: string;
}

interface Criterion {
  id: number;
  name: string;
  category: string;
  status: string;
}

interface DocumentRecord {
  id: number;
  title: string;
  department: string;
  criterion: string;
  fileName: string;
  submissionDate: string;
  status: string;
}

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  totalDepartments = 0;
  totalCriteria = 0;
  totalDocuments = 0;
  pendingDocuments = 0;
  overallProgress = 0;

  departmentProgress: {
    name: string;
    progress: number;
  }[] = [];

  recentDocuments: DocumentRecord[] = [];

  private departmentUrl = 'http://localhost:8080/api/departments';
  private criteriaUrl = 'http://localhost:8080/api/criteria';
  private documentUrl = 'http://localhost:8080/api/documents';

  constructor(
  private http: HttpClient,
  private cdr: ChangeDetectorRef
) {}
  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {

    forkJoin({
      departments: this.http.get<Department[]>(this.departmentUrl),
      criteria: this.http.get<Criterion[]>(this.criteriaUrl),
      documents: this.http.get<DocumentRecord[]>(this.documentUrl)
    }).subscribe({

      next: (data) => {

        this.totalDepartments = data.departments.length;
        this.totalCriteria = data.criteria.length;
        this.totalDocuments = data.documents.length;

        this.pendingDocuments = data.documents.filter(
          doc => doc.status === 'Pending'
        ).length;

        const approvedDocuments = data.documents.filter(
          doc => doc.status === 'Approved'
        ).length;

        this.overallProgress = this.totalDocuments > 0
          ? Math.round((approvedDocuments / this.totalDocuments) * 100)
          : 0;

        this.departmentProgress = data.departments.map(dept => {

          const deptDocuments = data.documents.filter(
            doc => doc.department === dept.name
          );

          const approved = deptDocuments.filter(
            doc => doc.status === 'Approved'
          ).length;

          const progress = deptDocuments.length > 0
            ? Math.round((approved / deptDocuments.length) * 100)
            : 0;

          return {
            name: dept.name,
            progress: progress
          };
        });

        this.recentDocuments = [...data.documents]
          .sort((a, b) =>
            b.submissionDate.localeCompare(a.submissionDate)
          )
           .slice(0, 4);
           this.cdr.markForCheck();

      },

      error: (error) => {
        console.error('Dashboard loading failed:', error);
        alert('Unable to load dashboard data. Check whether the backend is running.');
      }

    });
  }
}
