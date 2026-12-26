
import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DepartmentService, Department } from '../departments/departments.service';
import { DocumentsService, DocumentRecord } from './documents.service';
import { ElementRef, ViewChild } from '@angular/core';
@Component({
  selector: 'app-documents',
  imports: [FormsModule],
  templateUrl: './documents.html',
  styleUrl: './documents.css',
})
export class Documents implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  constructor(
  public departmentService: DepartmentService,
  private documentsService: DocumentsService,
  private cdr: ChangeDetectorRef
) {}
ngOnInit() {
  this.loadDocuments();

  this.departmentService.getDepartments().subscribe({
    next: () => {
      this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error loading departments:', error);
      alert('Unable to load departments. Check whether the backend is running.');
    }
  });
}
loadDocuments() {
  this.documentsService.getDocuments().subscribe({
    next: (data) => {
      this.documents = data;
      this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error loading documents:', error);
      alert('Unable to load documents. Check whether the backend is running.');
    }
  });
}

  get departments(): Department[] {
     return this.departmentService.departments;
}

  documents: DocumentRecord[] = [];

  title = '';
  department = '';
  criterion = '';
  fileName = '';
  submittedDate = '';
  storeFileName = '';
  status = 'Pending';
  selectedFile: File | null = null;
  editingId: number | null = null;
  nextId = 4;

  onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;

  if (input.files && input.files.length > 0) {
    this.selectedFile = input.files[0];
    this.fileName = this.selectedFile.name;
  }
}

 
saveDocument() {

  if (
    !this.title.trim() ||
    !this.department ||
    !this.criterion ||
    !this.submittedDate ||
    (this.editingId === null && !this.selectedFile)
  ) {
    alert('Please fill in all the details and select a file.');
    return;
  }

  if (this.editingId !== null) {

    const existingDocument = this.documents.find(
      item => item.id === this.editingId
    );

    if (!existingDocument) {
      return;
    }

    const updatedDocument: DocumentRecord = {
      ...existingDocument,
      title: this.title,
      department: this.department,
      criterion: this.criterion,
      submissionDate: this.submittedDate,
      status: this.status
    };

    this.documentsService.updateDocument(
      this.editingId,
      updatedDocument
    ).subscribe({
      next: (data) => {
        this.documents = this.documents.map(item =>
          item.id === data.id ? data : item
        );

        this.cdr.markForCheck();
        this.resetForm();
      },
      error: (error) => {
        console.error('Update failed:', error);
        alert('Unable to update document.');
      }
    });

  } else {

    const formData = new FormData();

    formData.append('file', this.selectedFile!);
    formData.append('title', this.title);
    formData.append('department', this.department);
    formData.append('criterion', this.criterion);
    formData.append('submissionDate', this.submittedDate);
    formData.append('status', this.status);

    this.documentsService.uploadDocument(formData).subscribe({
      next: (savedDocument) => {
        this.documents = [...this.documents, savedDocument];

        this.cdr.markForCheck();
        this.resetForm();
      },
      error: (error) => {
        console.error('Upload failed:', error);
        alert('Unable to upload document.');
      }
    });

  }
}
 

  editDocument(document: DocumentRecord) {
    this.editingId = document.id;
    this.title = document.title;
    this.department = document.department;
    this.criterion = document.criterion;
    this.fileName = document.fileName;
    this.submittedDate = document.submissionDate;
    this.status = document.status;
    this.selectedFile = null;
  }

  deleteDocument(id: number) {
  if (confirm('Are you sure you want to delete this document?')) {

    this.documentsService.deleteDocument(id).subscribe({
      next: () => {
        this.documents = this.documents.filter(
          item => item.id !== id
        );

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Delete failed:', error);
        alert('Unable to delete document.');
      }
    });

  }
}
downloadDocument(id: number) {
  const downloadUrl = this.documentsService.downloadDocument(id);

  window.open(downloadUrl, '_blank');
}

  resetForm() {
    this.title = '';
    this.department = '';
    this.criterion = '';
    this.fileName = '';
    this.submittedDate = '';
    this.status = 'Pending';
    this.selectedFile = null;
    if (this.fileInput) {
       this.fileInput.nativeElement.value = '';
}
    this.editingId = null;
  }
}
