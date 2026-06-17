import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { Etudiant, Formation } from '../../models/entities';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-etudiant-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './etudiant-form.component.html',
  styleUrl: './etudiant-form.component.css'
})
export class EtudiantFormComponent implements OnInit {
  formValue = this.formBuilder.nonNullable.group({
    nom: ['', [Validators.required, Validators.minLength(2)]],
    prenom: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    age: [18, [Validators.required, Validators.min(16), Validators.max(60)]],
    niveau: ['', Validators.required],
    formation: ['', Validators.required]
  });

  formations: Formation[] = [];
  isEditMode = false;
  etudiantId = '';
  isLoading = false;
  errorMessage = '';
  selectedPhotoFile: File | null = null;
  photoPreview = '';
  currentEtudiant?: Etudiant;

  constructor(
    private formBuilder: FormBuilder,
    private api: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.etudiantId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.etudiantId;
    this.loadFormations();

    if (this.isEditMode) {
      this.loadEtudiant();
    }
  }

  loadFormations(): void {
    this.api.getAllFormations().subscribe({
      next: (res) => {
        this.formations = res;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger les formations.');
      }
    });
  }

  loadEtudiant(): void {
    this.isLoading = true;
    this.api.getEtudiantById(this.etudiantId).subscribe({
      next: (res) => {
        this.currentEtudiant = res;
        this.formValue.patchValue({
          nom: res.nom,
          prenom: res.prenom,
          email: res.email,
          age: res.age,
          niveau: res.niveau,
          formation: res.formation && typeof res.formation === 'object' ? res.formation.id : (res.formation ?? '')
        });
        this.photoPreview = this.api.getPhotoUrl(res.photo);
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = this.api.getErrorMessage(error, 'Impossible de charger cet etudiant.');
        this.isLoading = false;
      }
    });
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    this.selectedPhotoFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.photoPreview = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  getInitials(): string {
    const prenom = this.formValue.get('prenom')?.value || this.currentEtudiant?.prenom || 'E';
    const nom = this.formValue.get('nom')?.value || this.currentEtudiant?.nom || 'T';
    return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
  }

  submit(): void {
    if (this.formValue.invalid) {
      this.formValue.markAllAsTouched();
      return;
    }

    this.clearDuplicateEmailState();
    this.isLoading = true;
    const payload = new FormData();
    const values = this.formValue.getRawValue();

    payload.append('nom', values.nom.trim());
    payload.append('prenom', values.prenom.trim());
    payload.append('email', values.email.trim().toLowerCase());
    payload.append('age', String(values.age));
    payload.append('niveau', values.niveau);
    payload.append('formation', values.formation);

    if (this.selectedPhotoFile) {
      payload.append('photo', this.selectedPhotoFile);
    }

    const request = this.isEditMode
      ? this.api.updateEtudiant(payload, this.etudiantId)
      : this.api.postEtudiant(payload);

    request.subscribe({
      next: async (response) => {
        const savedStudent = response.data;

        this.currentEtudiant = savedStudent;
        this.selectedPhotoFile = null;
        this.formValue.patchValue({
          nom: savedStudent.nom,
          prenom: savedStudent.prenom,
          email: savedStudent.email,
          age: savedStudent.age,
          niveau: savedStudent.niveau,
          formation: savedStudent.formation && typeof savedStudent.formation === 'object'
            ? savedStudent.formation.id
            : (savedStudent.formation ?? '')
        });
        this.photoPreview = this.api.getPhotoUrl(savedStudent.photo);
        this.isLoading = false;

        await Swal.fire({
          title: this.isEditMode ? 'Etudiant mis a jour' : 'Etudiant ajoute',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });

        this.router.navigate(this.isEditMode ? ['/etudiants', savedStudent.id] : ['/etudiants']);
      },
      error: async (error) => {
        this.isLoading = false;

        if (this.isDuplicateEmailError(error)) {
          this.formValue.get('email')?.setErrors({ duplicate: true });
          this.formValue.get('email')?.markAsTouched();
          await Swal.fire({
            title: 'Email deja utilise',
            text: 'Un etudiant avec cette adresse email existe deja.',
            icon: 'warning',
            confirmButtonColor: '#2563eb'
          });
          return;
        }

        await Swal.fire({
          title: 'Erreur',
          text: this.api.getErrorMessage(error, 'Operation impossible.'),
          icon: 'error',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  }

  private isDuplicateEmailError(error: { error?: { message?: string } }): boolean {
    return error.error?.message === 'Cet email est deja utilise par un autre etudiant.';
  }

  private clearDuplicateEmailState(): void {
    const emailControl = this.formValue.get('email');
    if (!emailControl?.hasError('duplicate')) {
      return;
    }

    const currentErrors = { ...(emailControl.errors || {}) };
    delete currentErrors['duplicate'];
    emailControl.setErrors(Object.keys(currentErrors).length ? currentErrors : null);
  }
}
