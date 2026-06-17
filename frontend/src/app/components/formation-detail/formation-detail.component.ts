import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Formation } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-formation-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './formation-detail.component.html',
  styleUrl: './formation-detail.component.css'
})
export class FormationDetailComponent implements OnInit {
  formation?: Formation;
  isLoading = true;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];

    this.api.getFormationById(id).subscribe({
      next: (res) => {
        this.formation = res;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger cette formation.');
        this.isLoading = false;
      }
    });
  }
}
