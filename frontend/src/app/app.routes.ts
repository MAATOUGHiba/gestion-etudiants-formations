import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { DashboardPage } from './pages/dashboard.page';
import { EtudiantDetailPage } from './pages/etudiant-detail.page';
import { EtudiantFormPage } from './pages/etudiant-form.page';
import { EtudiantListePage } from './pages/etudiant-liste.page';
import { FormationDetailPage } from './pages/formation-detail.page';
import { FormationFormPage } from './pages/formation-form.page';
import { FormationListePage } from './pages/formation-liste.page';
import { LoginPage } from './pages/login.page';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: '', component: DashboardPage, canActivate: [authGuard] },
  { path: 'etudiants', component: EtudiantListePage },
  { path: 'etudiants/ajouter', component: EtudiantFormPage, canActivate: [authGuard] },
  { path: 'etudiants/modifier/:id', component: EtudiantFormPage, canActivate: [authGuard] },
  { path: 'etudiants/:id', component: EtudiantDetailPage },
  { path: 'formations', component: FormationListePage },
  { path: 'formations/ajouter', component: FormationFormPage, canActivate: [authGuard] },
  { path: 'formations/modifier/:id', component: FormationFormPage, canActivate: [authGuard] },
  { path: 'formations/:id', component: FormationDetailPage },
  { path: '**', redirectTo: '' }
];
