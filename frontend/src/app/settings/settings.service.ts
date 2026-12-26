
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface SystemSettings {
  institutionName: string;
  institutionCode: string;
  contactEmail: string;
  academicYear: string;
  accreditationFramework: string;
  targetPercentage: number;
  submissionDeadline: string;
  adminName: string;
  adminRole: string;
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {

  private defaultSettings: SystemSettings = {
    institutionName: 'Smart University',
    institutionCode: 'SU001',
    contactEmail: 'admin@smartuniversity.edu',
    academicYear: '2026-2027',
    accreditationFramework: 'Institutional Assessment',
    targetPercentage: 70,
    submissionDeadline: '2027-04-30',
    adminName: 'System Administrator',
    adminRole: 'Institution Administrator'
  };

  private settingsSubject = new BehaviorSubject<SystemSettings>(
    this.loadSettings()
  );

  settings$ = this.settingsSubject.asObservable();

  getSettings(): SystemSettings {
    return this.settingsSubject.value;
  }

  updateSettings(settings: SystemSettings): void {
    this.settingsSubject.next(settings);
    localStorage.setItem('systemSettings', JSON.stringify(settings));
  }

  private loadSettings(): SystemSettings {
    const savedSettings = localStorage.getItem('systemSettings');

    if (savedSettings) {
      try {
        return {
          ...this.defaultSettings,
          ...JSON.parse(savedSettings)
        };
      } catch {
        return this.defaultSettings;
      }
    }

    return this.defaultSettings;
  }
}
