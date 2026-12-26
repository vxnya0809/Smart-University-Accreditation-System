
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Departments } from './departments/departments';
import { Criteria } from './criteria/criteria';
import { Documents } from './documents/documents';
import { Reports } from './reports/reports';
import { Settings} from './settings/settings';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'departments', component: Departments },
  { path: 'criteria', component: Criteria },
  { path: 'documents', component: Documents },
  { path: 'reports', component: Reports },
  { path: 'settings', component: Settings }
];
