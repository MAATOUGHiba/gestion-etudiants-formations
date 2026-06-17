import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { Etudiant, Formation } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-etudiant-liste',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './etudiant-liste.component.html',
  styleUrl: './etudiant-liste.component.css'
})
export class EtudiantListeComponent implements OnInit {
  etudiants: Etudiant[] = [];
  filteredEtudiants: Etudiant[] = [];
  formations: Formation[] = [];
  searchText = '';
  selectedFormation = '';
  selectedNiveau = '';
  isLoading = true;
  errorMessage = '';

  constructor(public api: ApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.getAllEtudiants();
    this.getAllFormations();
  }

  getAllEtudiants(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.api.getAllEtudiants().subscribe({
      next: (res) => {
        this.etudiants = Array.isArray(res) ? res : [];

        try {
          this.applyFilters();
        } catch (error) {
          console.error('Erreur pendant le filtrage des etudiants:', error);
          this.filteredEtudiants = [];
          this.errorMessage = 'Impossible d afficher la liste des etudiants.';
        } finally {
          this.isLoading = false;
        }
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger les etudiants.');
        this.filteredEtudiants = [];
        this.isLoading = false;
      }
    });
  }

  getAllFormations(): void {
    this.api.getAllFormations().subscribe({
      next: (res) => {
        this.formations = Array.isArray(res) ? res : [];
      },
      error: (error) => {
        console.error('Erreur chargement formations:', error);
      }
    });
  }

  applyFilters(): void {
    const searchValue = this.normalizeText(this.searchText);

    this.filteredEtudiants = this.etudiants
      .filter((etudiant) => {
        const fullName = this.normalizeText(`${etudiant.prenom ?? ''} ${etudiant.nom ?? ''}`);
        const email = this.normalizeText(etudiant.email ?? '');
        const niveau = this.normalizeText(etudiant.niveau ?? '');
        const formationName = this.normalizeText(this.getFormationName(etudiant));
        const formationId = this.getFormationId(etudiant);

        const matchSearch =
          !searchValue ||
          fullName.includes(searchValue) ||
          email.includes(searchValue) ||
          formationName.includes(searchValue) ||
          niveau.includes(searchValue);

        const matchFormation =
          !this.selectedFormation ||
          formationId === this.selectedFormation ||
          formationName === this.normalizeText(this.getSelectedFormationName());

        const matchNiveau = !this.selectedNiveau || etudiant.niveau === this.selectedNiveau;

        return matchSearch && matchFormation && matchNiveau;
      })
      .sort((a, b) => `${a.nom ?? ''} ${a.prenom ?? ''}`.localeCompare(`${b.nom ?? ''} ${b.prenom ?? ''}`));
  }

  async deleteEtudiant(etudiant: Etudiant): Promise<void> {
    const result = await Swal.fire({
      title: 'Supprimer cet etudiant ?',
      text: `${etudiant.prenom} ${etudiant.nom} sera retire de la liste.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    });

    if (!result.isConfirmed) {
      return;
    }

    this.api.deleteEtudiant(etudiant.id).subscribe({
      next: async () => {
        await Swal.fire({
          title: 'Suppression reussie',
          text: "L'etudiant a ete supprime.",
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
        this.getAllEtudiants();
      },
      error: async (error) => {
        await Swal.fire({
          title: 'Erreur',
          text: this.api.getErrorMessage(error, 'La suppression a echoue.'),
          icon: 'error',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  }

  getFormationName(etudiant: Etudiant): string {
    if (etudiant.formation && typeof etudiant.formation === 'object') {
      return etudiant.formation.nom || 'Formation supprimee';
    }

    return 'Non assignee';
  }

  getFormationId(etudiant: Etudiant): string {
    if (etudiant.formation && typeof etudiant.formation === 'object') {
      return etudiant.formation.id || '';
    }

    return typeof etudiant.formation === 'string' ? etudiant.formation : '';
  }

  getInitials(etudiant: Etudiant): string {
    return `${(etudiant.prenom ?? 'E').charAt(0)}${(etudiant.nom ?? 'T').charAt(0)}`.toUpperCase();
  }

  private getSelectedFormationName(): string {
    return this.formations.find((formation) => formation.id === this.selectedFormation)?.nom ?? '';
  }

  private normalizeText(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
  }
}
