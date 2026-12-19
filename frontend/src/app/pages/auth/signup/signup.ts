import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, minLength, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthServices } from '../../../services/auth-services';
import { Apiauth } from '../../../model/apiauth';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  private readonly auth = inject(AuthServices);
  private readonly router = inject(Router);

  readonly isSubmitting = signal(false);

  private readonly signupModel = signal<Pick<Apiauth, 'name' | 'email' | 'password'>>({
    name: '',
    email: '',
    password: '',
  });

  readonly signupForm = form(this.signupModel, (schema) => {
    required(schema.name, { message: 'Name is required.' });
    minLength(schema.name, 2, { message: 'Name must be at least 2 characters.' });
    required(schema.email, { message: 'Email is required.' });
    email(schema.email, { message: 'Enter a valid email address.' });
    required(schema.password, { message: 'Password is required.' });
    minLength(schema.password, 8, { message: 'Password must be at least 8 characters.' });
  });

  onSubmitForm(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isSubmitting()) return;

    submit(this.signupForm, async (result) => {
      this.isSubmitting.set(true);

      try {
        const signupData = result().value();
        await this.auth.signup(signupData);
        sessionStorage.setItem('email', signupData.email);
      } catch (error: unknown) {
        toast.error(this.getErrorMessage(error));
        this.isSubmitting.set(false);
        return;
      }

      this.isSubmitting.set(false);
      toast.success('Account created successfully.');
      await this.router.navigateByUrl('/auth/confirmemail');
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return 'Unable to create your account. Please try again.';
  }
}