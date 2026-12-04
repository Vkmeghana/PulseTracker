import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

interface UserResponse {
  id: string;
  email: string;
  displayName: string;
  createdAt: string;
}

interface CsrfResponse {
  token: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly http = inject(HttpClient);
  private readonly formBuilder = inject(FormBuilder);

  readonly submitting = signal(false);
  readonly error = signal<string | null>(null);
  readonly createdUser = signal<UserResponse | null>(null);
  readonly csrfReady = signal(false);
  private readonly csrfToken = signal<string | null>(null);

  readonly registerForm = this.formBuilder.nonNullable.group({
    displayName: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(320)]],
    password: ['', [
      Validators.required,
      Validators.minLength(12),
      Validators.maxLength(72)
    ]]
  });

  constructor() {
    this.http.get<CsrfResponse>('/api/auth/csrf').subscribe({
      next: (response) => {
        this.csrfToken.set(response.token);
      this.csrfReady.set(true);
      this.error.set(null);
      },
      error: (response: HttpErrorResponse) => {
        this.error.set(`Could not obtain the security token (HTTP ${response.status}).`);
      }
    });
  }

  register(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const csrfToken = this.csrfToken();
    if (!csrfToken) {
      this.error.set('The security token is not ready. Reload this page and try again.');
      return;
    }

    const formValue = this.registerForm.getRawValue();
    const request = {
      ...formValue,
      displayName: formValue.displayName.trim(),
      email: formValue.email.trim().toLowerCase()
    };

    this.submitting.set(true);
    this.error.set(null);
    this.createdUser.set(null);

    this.http.post<UserResponse>('/api/users', request, {
      headers: { 'X-XSRF-TOKEN': csrfToken }
    }).subscribe({
      next: (user) => {
        this.createdUser.set(user);
        this.registerForm.reset();
        this.submitting.set(false);
      },
      error: (response: HttpErrorResponse) => {
        this.error.set(
          response.status === 409
            ? 'An account with this email already exists.'
            : response.status === 400
              ? 'Check the name, email, and password requirements.'
              : response.status === 403
                ? 'The security token was rejected. Reload the page to get a fresh token.'
                : response.status === 0
                  ? 'Could not reach the API. Check that the backend is running.'
                  : `Registration failed (HTTP ${response.status}).`
        );
        this.submitting.set(false);
      }
    });
  }
}
