import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-formation-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './formation-form.component.html',
  styleUrl: './formation-form.component.css'
})
export class FormationFormComponent implements OnInit {
  formValue = this.formBuilder.nonNullable.group({
    nom: ['', Validators.required],
    description: [''],
    duree: [''],
    domaine: ['']
  });

  isEditMode = false;
  formationId = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private api: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.formationId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.formationId;

    if (this.isEditMode) {
      this.loadFormation();
    }
  }

  loadFormation(): void {
    this.isLoading = true;
    this.api.getFormationById(this.formationId).subscribe({
      next: (res) => {
        this.formValue.patchValue(res);
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger cette formation.');
        this.isLoading = false;
      }
    });
  }

  submit(): void {
    if (this.formValue.invalid) {
      this.formValue.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const payload = this.formValue.getRawValue();
    const request = this.isEditMode
      ? this.api.updateFormation(payload, this.formationId)
      : this.api.postFormation(payload);

    request.subscribe({
      next: async () => {
        this.isLoading = false;
        await Swal.fire({
          title: this.isEditMode ? 'Formation mise a jour' : 'Formation ajoutee',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
        this.router.navigate(['/formations']);
      },
      error: async (error) => {
        this.isLoading = false;
        await Swal.fire({
          title: 'Erreur',
          text: this.api.getErrorMessage(error, 'Operation impossible.'),
          icon: 'error',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  }
}
