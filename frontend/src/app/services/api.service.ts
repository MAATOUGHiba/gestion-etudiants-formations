import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Etudiant, Formation } from '../models/entities';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAllEtudiants(): Observable<Etudiant[]> {
    return this.http.get<Etudiant[]>(`${this.baseUrl}/etudiants`);
  }

  getEtudiantById(id: string): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.baseUrl}/etudiants/${id}`);
  }

  postEtudiant(data: FormData): Observable<{ success: boolean; message: string; data: Etudiant }> {
    return this.http.post<{ success: boolean; message: string; data: Etudiant }>(`${this.baseUrl}/etudiants`, data);
  }

  updateEtudiant(data: FormData, id: string): Observable<{ success: boolean; message: string; data: Etudiant }> {
    return this.http.put<{ success: boolean; message: string; data: Etudiant }>(`${this.baseUrl}/etudiants/${id}`, data);
  }

  deleteEtudiant(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/etudiants/${id}`);
  }

  getAllFormations(): Observable<Formation[]> {
    return this.http.get<Formation[]>(`${this.baseUrl}/formations`);
  }

  getFormationById(id: string): Observable<Formation> {
    return this.http.get<Formation>(`${this.baseUrl}/formations/${id}`);
  }

  postFormation(data: Partial<Formation>): Observable<{ message: string; data: Formation }> {
    return this.http.post<{ message: string; data: Formation }>(`${this.baseUrl}/formations`, data);
  }

  updateFormation(data: Partial<Formation>, id: string): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.baseUrl}/formations/${id}`, data);
  }

  deleteFormation(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/formations/${id}`);
  }

  getErrorMessage(error: { status?: number; error?: { message?: string } }, fallback: string): string {
    if (error.status === 0) {
      return 'Backend indisponible. Lancez le serveur Node.js sur http://localhost:3000.';
    }

    if (error.status === 401) {
      return error.error?.message || 'Connectez-vous en tant qu administrateur pour continuer.';
    }

    return error.error?.message || fallback;
  }

  getPhotoUrl(photo?: string): string {
    if (!photo) {
      return '';
    }

    return `${this.baseUrl.replace('/api', '')}${photo}`;
  }
}
