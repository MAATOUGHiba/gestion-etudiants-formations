import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  formValue = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = false;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  submit(): void {
    if (this.formValue.invalid) {
      this.formValue.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const credentials = this.formValue.getRawValue();

    this.authService.login({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password
    }).subscribe({
      next: async () => {
        this.isLoading = false;
        await Swal.fire({
          title: 'Connexion reussie',
          icon: 'success',
          confirmButtonColor: '#2563eb'
        });
        this.router.navigate(['/']);
      },
      error: async (error) => {
        this.isLoading = false;
        await Swal.fire({
          title: 'Connexion impossible',
          text: error.error?.message || 'Verifiez vos identifiants admin.',
          icon: 'error',
          confirmButtonColor: '#2563eb'
        });
      }
    });
  }
}
