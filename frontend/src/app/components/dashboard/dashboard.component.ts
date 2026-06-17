import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Etudiant, Formation } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  etudiants: Etudiant[] = [];
  formations: Formation[] = [];
  isLoading = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getAllEtudiants().subscribe({
      next: (res) => {
        this.etudiants = res;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });

    this.api.getAllFormations().subscribe({
      next: (res) => {
        this.formations = res;
      }
    });
  }

  get recentEtudiants(): Etudiant[] {
    return [...this.etudiants].slice(0, 4);
  }
}
