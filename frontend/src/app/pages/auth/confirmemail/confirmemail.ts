import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormField, form, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-confirmemail',
  styleUrl: './confirmemail.css',
  templateUrl: './confirmemail.html',
})
export class Confirmemail {
  private readonly auth = inject(AuthServices);
  private readonly router = inject(Router);

  readonly email = sessionStorage.getItem('email') ?? '';
  readonly isSubmitting = signal(false);

  private readonly confirmationModel = signal({ confimOTP: '' });

  readonly confirmationForm = form(this.confirmationModel, (schema) => {
    required(schema.confimOTP, { message: 'Verification code is required.' });
  });

  onSubmitForm(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isSubmitting() || !this.email) return;

    submit(this.confirmationForm, async (result) => {
      this.isSubmitting.set(true);

      try {
        await this.auth.confirmEmail({
          email: this.email,
          confimOTP: result().value().confimOTP,
        });
      } catch (error: unknown) {
        toast.error(this.getErrorMessage(error));
        this.isSubmitting.set(false);
        return;
      }

      this.isSubmitting.set(false);
      sessionStorage.removeItem('email');
      toast.success('Email confirmed successfully.');
      await this.router.navigateByUrl('/auth/login');
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.error instanceof SyntaxError) {
        return 'The confirmation API returned an invalid response.';
      }

      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return 'Unable to confirm your email. Please check the verification code and try again.';
  }
}
