
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../departments/departments.service';
import { CriteriaService, Criterion } from './criteria.service';
import { Component, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-criteria',
  imports: [FormsModule],
  templateUrl: './criteria.html',
  styleUrl: './criteria.css',
})
export class Criteria {

  constructor(
  public departmentService: DepartmentService,
  private criteriaService: CriteriaService,
  private cdr: ChangeDetectorRef
) {
  this.loadCriteria();
}
  get departments(): Department[] {
    return this.departmentService.departments;
  }

  categories: string[] = [
    'Student Performance & Outcomes',
    'Faculty Quality',
    'Infrastructure & Learning Resources',
    'Student Support & Progression',
    'Community Engagement & Social Responsibility',
    'Inclusivity & Diversity'
  ];

  criteria: Criterion[] = [];

  criterionName = '';
  category = '';
  applicability = 'All Departments';
  department = 'All Departments';
  description = '';
  status = 'Pending';

  editingId: number | null = null;

  loadCriteria() {
    this.criteriaService.getCriteria().subscribe({
      next: (data) => {
        this.criteria = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading criteria:', error);
        alert('Unable to load criteria. Check whether the backend is running.');
      }
    });
  }

  saveCriterion() {

    if (
      !this.criterionName.trim() ||
      !this.category ||
      !this.description.trim() ||
      (this.applicability === 'Specific Department' && !this.department)
    ) {
      alert('Please fill in all the required details.');
      return;
    }

    const selectedDepartment =
      this.applicability === 'All Departments'
        ? 'All Departments'
        : this.department;

    const criterion: Criterion = {
      id: this.editingId ?? 0,
      name: this.criterionName,
      category: this.category,
      applicability: this.applicability,
      department: selectedDepartment,
      description: this.description,
      status: this.status
    };

    if (this.editingId !== null) {

      this.criteriaService.updateCriterion(criterion).subscribe({
  next: (updatedCriterion) => {
    this.criteria = this.criteria.map(item =>
      item.id === updatedCriterion.id ? updatedCriterion : item
    );

    this.cdr.markForCheck();
    this.resetForm();
  },
  error: (error) => {
    console.error('Update failed:', error);
    alert('Unable to update criterion.');
  }
});

    } else {

      this.criteriaService.addCriterion(criterion).subscribe({
  next: (savedCriterion) => {
    this.criteria = [...this.criteria, savedCriterion];

    this.cdr.markForCheck();
    this.resetForm();
  },
  error: (error) => {
    console.error('Add failed:', error);
    alert('Unable to add criterion.');
  }
});
    }
  }

  editCriterion(criterion: Criterion) {
    this.editingId = criterion.id;
    this.criterionName = criterion.name;
    this.category = criterion.category;
    this.applicability = criterion.applicability;
    this.department = criterion.department;
    this.description = criterion.description;
    this.status = criterion.status;
  }

  deleteCriterion(id: number) {
  if (confirm('Are you sure you want to delete this criterion?')) {

    this.criteriaService.deleteCriterion(id).subscribe({
      next: () => {
        this.criteria = this.criteria.filter(
          item => item.id !== id
        );

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Delete failed:', error);
        alert('Unable to delete criterion.');
      }
    });

  }
}

  resetForm() {
    this.criterionName = '';
    this.category = '';
    this.applicability = 'All Departments';
    this.department = 'All Departments';
    this.description = '';
    this.status = 'Pending';
    this.editingId = null;
  }
}
