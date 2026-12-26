
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';
import { SettingsService } from '../settings/settings.service';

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
  applicability: string;
  department: string;
  description: string;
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

interface DepartmentReport {
  name: string;
  actual: number;
  target: number;
  status: string;
  remarks: string;
}

interface CriteriaReport {
  name: string;
  percentage: number;
  status: string;
}

@Component({
  selector: 'app-reports',
  imports: [],
  templateUrl: './reports.html',
  styleUrl: './reports.css',
})
export class Reports implements OnInit {

  universityName = 'Smart University';
  academicYear = '2026–2027';
  accreditationFramework = 'Institutional Assessment';
  submissionDeadline = '30 April 2027';
  generatedDate = new Date().toLocaleDateString('en-IN');

  targetPercentage = 70;
  overallPercentage = 0;
  averageCriteriaPassPercentage = 0;

  totalCriteria = 0;
  criteriaMet = 0;
  criteriaNotMet = 0;
  criteriaUnderReview = 0;

  totalDocuments = 0;
  approvedDocuments = 0;
  pendingDocuments = 0;
  documentsUnderReview = 0;

  totalDepartments = 0;

  departmentReports: DepartmentReport[] = [];
  criteriaReports: CriteriaReport[] = [];

  correctiveActions: {
    area: string;
    current: number;
    target: number;
    action: string;
    deadline: string;
  }[] = [];

  milestones = [
    { name: 'Criteria review', date: '15 January 2027', status: 'Completed' },
    { name: 'Department evidence collection', date: '28 February 2027', status: 'Completed' },
    { name: 'Corrective action review', date: '31 March 2027', status: 'In Progress' },
    { name: 'Final report submission', date: '30 April 2027', status: 'Upcoming' }
  ];

  private departmentUrl = 'http://localhost:8080/api/departments';
  private criteriaUrl = 'http://localhost:8080/api/criteria';
  private documentUrl = 'http://localhost:8080/api/documents';

  constructor(
    private settingsService: SettingsService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {
    const settings = this.settingsService.getSettings();

    this.universityName = settings.institutionName;
    this.academicYear = settings.academicYear;
    this.accreditationFramework = settings.accreditationFramework;

    this.submissionDeadline = settings.submissionDeadline
      ? new Date(settings.submissionDeadline + 'T00:00:00').toLocaleDateString('en-IN')
      : 'Not specified';

    this.targetPercentage = settings.targetPercentage;
  }

  ngOnInit() {
    this.loadReportData();
  }

  get targetAchieved(): boolean {
    return this.overallPercentage >= this.targetPercentage;
  }

  loadReportData() {

    forkJoin({
      departments: this.http.get<Department[]>(this.departmentUrl),
      criteria: this.http.get<Criterion[]>(this.criteriaUrl),
      documents: this.http.get<DocumentRecord[]>(this.documentUrl)
    }).subscribe({

      next: (data) => {

        const departments = data.departments;
        const criteria = data.criteria;
        const documents = data.documents;

        // Department statistics
        this.totalDepartments = departments.length;

        // Document statistics
        this.totalDocuments = documents.length;

        this.approvedDocuments = documents.filter(
          doc => doc.status === 'Approved'
        ).length;

        this.pendingDocuments = documents.filter(
          doc => doc.status === 'Pending'
        ).length;

        this.documentsUnderReview = documents.filter(
          doc => doc.status === 'Under Review'
        ).length;

        this.overallPercentage = this.totalDocuments > 0
          ? Math.round((this.approvedDocuments / this.totalDocuments) * 100)
          : 0;

        // Criteria statistics
        this.totalCriteria = criteria.length;

        this.criteriaMet = criteria.filter(
          item => item.status === 'Completed'
        ).length;

        this.criteriaNotMet = criteria.filter(
          item => item.status === 'Pending'
        ).length;

        this.criteriaUnderReview = criteria.filter(
          item => item.status === 'In Progress'
        ).length;

        // Convert criterion statuses into indicative percentages:
        // Completed = 100%, In Progress = 50%, Pending = 0%
        const categoryMap = new Map<string, number[]>();

        criteria.forEach(item => {

          const category = item.category || 'Uncategorized';

          let percentage = 0;

          if (item.status === 'Completed') {
            percentage = 100;
          } else if (item.status === 'In Progress') {
            percentage = 50;
          }

          if (!categoryMap.has(category)) {
            categoryMap.set(category, []);
          }

          categoryMap.get(category)!.push(percentage);
        });

        this.criteriaReports = Array.from(categoryMap.entries()).map(
          ([name, percentages]) => {

            const average = Math.round(
              percentages.reduce((sum, value) => sum + value, 0)
              / percentages.length
            );

            return {
              name,
              percentage: average,
              status: average >= this.targetPercentage ? 'Met' : 'Not Met'
            };
          }
        );

        this.averageCriteriaPassPercentage =
          this.criteriaReports.length > 0
            ? Math.round(
                this.criteriaReports.reduce(
                  (sum, item) => sum + item.percentage, 0
                ) / this.criteriaReports.length
              )
            : 0;

        // Department-wise document approval performance
        this.departmentReports = departments.map(dept => {

          const deptDocuments = documents.filter(
            doc => doc.department === dept.name
          );

          const approved = deptDocuments.filter(
            doc => doc.status === 'Approved'
          ).length;

          const actual = deptDocuments.length > 0
            ? Math.round((approved / deptDocuments.length) * 100)
            : 0;

          let status = 'Needs Attention';
          let remarks = 'No approved documents recorded yet.';

          if (deptDocuments.length === 0) {
            status = 'No Submissions';
            remarks = 'No documents have been submitted by this department.';
          } else if (actual >= this.targetPercentage) {
            status = actual > this.targetPercentage
              ? 'On Track'
              : 'Target Met';

            remarks = 'Document approval target achieved.';
          } else {
            remarks = 'Additional document approvals are required.';
          }

          return {
            name: dept.name,
            actual,
            target: this.targetPercentage,
            status,
            remarks
          };
        });

        // Dynamic corrective action suggestions
        this.correctiveActions = [];

        this.departmentReports
          .filter(dept => dept.actual < dept.target)
          .forEach(dept => {
            this.correctiveActions.push({
              area: dept.name,
              current: dept.actual,
              target: dept.target,
              action: 'Improve document submissions and obtain the required approvals.',
              deadline: this.submissionDeadline
            });
          });

        this.criteriaReports
          .filter(item => item.percentage < this.targetPercentage)
          .forEach(item => {
            this.correctiveActions.push({
              area: item.name,
              current: item.percentage,
              target: this.targetPercentage,
              action: 'Improve criterion completion and supporting evidence.',
              deadline: this.submissionDeadline
            });
          });

        if (this.pendingDocuments + this.documentsUnderReview > 0) {
          this.correctiveActions.push({
            area: 'Document Verification',
            current: this.pendingDocuments + this.documentsUnderReview,
            target: 0,
            action: 'Complete verification and approval of pending and under-review documents.',
            deadline: this.submissionDeadline
          });
        }

        this.cdr.markForCheck();

      },

      error: (error) => {
        console.error('Report loading failed:', error);
        alert('Unable to load report data. Check whether the backend is running.');
      }

    });
  }

  downloadReport(): void {
    window.print();
  }
}
