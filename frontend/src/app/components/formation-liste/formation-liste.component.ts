import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { Formation } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-formation-liste',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './formation-liste.component.html',
  styleUrl: './formation-liste.component.css'
})
export class FormationListeComponent implements OnInit {
  formations: Formation[] = [];
  filteredFormations: Formation[] = [];
  searchText = '';
  isLoading = true;
  errorMessage = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.getAllFormations();
  }

  getAllFormations(): void {
    this.isLoading = true;
    this.api.getAllFormations().subscribe({
      next: (res) => {
        this.formations = res;
        this.applyFilter();
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger les formations.');
        this.isLoading = false;
      }
    });
  }

  applyFilter(): void {
    const searchValue = this.normalizeText(this.searchText);

    this.filteredFormations = this.formations.filter((formation) => {
      const content = this.normalizeText([
        formation.nom,
        formation.description,
        formation.domaine,
        formation.duree
      ].filter(Boolean).join(' '));

      return !searchValue || content.includes(searchValue);
    });
  }

  async deleteFormation(formation: Formation): Promise<void> {
    const result = await Swal.fire({
      title: 'Supprimer cette formation ?',
      text: `${formation.nom} sera retiree de la liste.`,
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

    this.api.deleteFormation(formation.id).subscribe({
      next: async () => {
        await Swal.fire({
          title: 'Formation supprimee',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
        this.getAllFormations();
      },
      error: async (error) => {
        await Swal.fire({
          title: 'Erreur',
          text: this.api.getErrorMessage(error, 'Suppression impossible.'),
          icon: 'error',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  }

  private normalizeText(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();
  }
}
