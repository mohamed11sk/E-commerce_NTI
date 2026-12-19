import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, required, submit } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-forgetpassword',
  styleUrl: './forgetpassword.css',
  templateUrl: './forgetpassword.html',
})
export class Forgetpassword {
  private readonly auth = inject(AuthServices);

  readonly isSubmitting = signal(false);

  private readonly recoveryModel = signal({ email: '' });

  readonly recoveryForm = form(this.recoveryModel, (schema) => {
    required(schema.email, { message: 'Email is required.' });
    email(schema.email, { message: 'Enter a valid email address.' });
  });

  onSubmitForm(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isSubmitting()) return;

    submit(this.recoveryForm, async (result) => {
      this.isSubmitting.set(true);

      try {
        await this.auth.requestPasswordReset({ email: result().value().email });
      } catch (error: unknown) {
        toast.error(this.getErrorMessage(error));
        this.isSubmitting.set(false);
        return;
      }

      this.isSubmitting.set(false);
      toast.success('If an account exists for this email, reset instructions will be sent.');
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.error instanceof SyntaxError) {
        return 'The password recovery API returned an invalid response.';
      }

      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return 'Unable to send password recovery instructions. Please try again.';
  }
}
