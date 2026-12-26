
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SettingsService } from './settings.service';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings {

  institutionName = '';
  institutionCode = '';
  contactEmail = '';

  academicYear = '';
  accreditationFramework = '';

  targetPercentage = 70;
  submissionDeadline = '';

  adminName = '';
  adminRole = '';

  savedMessage = false;

  constructor(private settingsService: SettingsService) {
    const settings = this.settingsService.getSettings();

    this.institutionName = settings.institutionName;
    this.institutionCode = settings.institutionCode;
    this.contactEmail = settings.contactEmail;
    this.academicYear = settings.academicYear;
    this.accreditationFramework = settings.accreditationFramework;
    this.targetPercentage = settings.targetPercentage;
    this.submissionDeadline = settings.submissionDeadline;
    this.adminName = settings.adminName;
    this.adminRole = settings.adminRole;
  }

  saveSettings(): void {
    this.settingsService.updateSettings({
      institutionName: this.institutionName,
      institutionCode: this.institutionCode,
      contactEmail: this.contactEmail,
      academicYear: this.academicYear,
      accreditationFramework: this.accreditationFramework,
      targetPercentage: this.targetPercentage,
      submissionDeadline: this.submissionDeadline,
      adminName: this.adminName,
      adminRole: this.adminRole
    });

    this.savedMessage = true;
  }
}
