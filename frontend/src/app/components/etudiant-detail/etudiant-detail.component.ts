import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Etudiant } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-etudiant-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './etudiant-detail.component.html',
  styleUrl: './etudiant-detail.component.css'
})
export class EtudiantDetailComponent implements OnInit {
  etudiant?: Etudiant;
  isLoading = true;
  errorMessage = '';

  constructor(private route: ActivatedRoute, public api: ApiService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    this.api.getEtudiantById(id).subscribe({
      next: (res) => {
        this.etudiant = res;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger les details de cet etudiant.');
        this.isLoading = false;
      }
    });
  }

  get formationName(): string {
    if (!this.etudiant) {
      return '';
    }

    return this.etudiant.formation && typeof this.etudiant.formation === 'object'
      ? this.etudiant.formation.nom
      : 'Non assignee';
  }

  get initials(): string {
    if (!this.etudiant) {
      return 'ET';
    }

    return `${this.etudiant.prenom.charAt(0)}${this.etudiant.nom.charAt(0)}`.toUpperCase();
  }
}
