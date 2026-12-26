
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from './departments.service';
import { Component, ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-departments',
  imports: [FormsModule],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments {

  departments: Department[] = [];
  constructor(
  public departmentService: DepartmentService,
  private cdr: ChangeDetectorRef
) {
  this.loadDepartments();
}
  
  departmentName = '';
  departmentCode = '';
  departmentHod = '';

  editingId: number | null = null;

  loadDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading departments:', error);
        alert('Unable to load departments. Check whether the backend is running.');
      }
    });
  }

  saveDepartment() {
    if (
      !this.departmentName.trim() ||
      !this.departmentCode.trim() ||
      !this.departmentHod.trim()
    ) {
      alert('Please fill in all department details.');
      return;
    }

    const department: Department = {
      id: this.editingId ?? 0,
      name: this.departmentName,
      code: this.departmentCode,
      hod: this.departmentHod
    };

    if (this.editingId !== null) {
      this.departmentService.updateDepartment(department).subscribe({
  next: (updatedDepartment) => {
    this.departments = this.departments.map(item =>
      item.id === updatedDepartment.id ? {
        id: updatedDepartment.id,
        name: updatedDepartment.name,
        code: updatedDepartment.code,
        hod: updatedDepartment.headOfDepartment
      } : item
    );

    this.departmentService.departments = this.departments;
    this.cdr.markForCheck();
    this.resetForm();
  },
  error: (error) => {
    console.error('Update failed:', error);
    alert('Unable to update department.');
  }
});
    } else {
      this.departmentService.addDepartment(department).subscribe({
  next: (savedDepartment) => {
    const newDepartment: Department = {
      id: savedDepartment.id,
      name: savedDepartment.name,
      code: savedDepartment.code,
      hod: savedDepartment.headOfDepartment
    };

    this.departments = [...this.departments, newDepartment];
    this.departmentService.departments = this.departments;

    this.cdr.markForCheck();
    this.resetForm();
  },
  error: (error) => {
    console.error('Add failed:', error);
    alert('Unable to add department.');
  }
});
    }
  }

  editDepartment(department: Department) {
    this.editingId = department.id;
    this.departmentName = department.name;
    this.departmentCode = department.code;
    this.departmentHod = department.hod;
  }

  deleteDepartment(id: number) {
  if (confirm('Are you sure you want to delete this department?')) {
    this.departmentService.deleteDepartment(id).subscribe({
      next: () => {
        this.departments = this.departments.filter(item => item.id !== id);
        this.departmentService.departments = this.departments;

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Delete failed:', error);
        alert('Unable to delete department.');
      }
    });
  }
}

  resetForm() {
    this.departmentName = '';
    this.departmentCode = '';
    this.departmentHod = '';
    this.editingId = null;
  }
}
