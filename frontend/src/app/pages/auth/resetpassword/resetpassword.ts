import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormField, form, minLength, required, submit } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-resetpassword',
  styleUrl: './resetpassword.css',
  templateUrl: './resetpassword.html',
})
export class Resetpassword {
  private readonly auth = inject(AuthServices);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly resetToken = this.route.snapshot.paramMap.get('id') ?? '';
  readonly isSubmitting = signal(false);
  readonly passwordsMatch = signal(true);

  private readonly resetModel = signal({
    password: '',
    confirmPassword: '',
  });

  readonly resetForm = form(this.resetModel, (schema) => {
    required(schema.password, { message: 'New password is required.' });
    minLength(schema.password, 8, {
      message: 'Password must be at least 8 characters.',
    });
    required(schema.confirmPassword, { message: 'Please confirm your password.' });
  });

  onSubmitForm(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isSubmitting() || !this.resetToken) return;

    submit(this.resetForm, async (result) => {
      const { password, confirmPassword } = result().value();

      if (password !== confirmPassword) {
        this.passwordsMatch.set(false);
        return;
      }

      this.passwordsMatch.set(true);
      this.isSubmitting.set(true);

      try {
        await this.auth.resetPassword(this.resetToken, { password });
      } catch (error: unknown) {
        toast.error(this.getErrorMessage(error));
        this.isSubmitting.set(false);
        return;
      }

      this.isSubmitting.set(false);
      toast.success('Password reset successfully.');
      await this.router.navigateByUrl('/auth/login');
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.error instanceof SyntaxError) {
        return 'The password reset API returned an invalid response.';
      }

      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return error instanceof Error ? error.message : 'Unable to reset your password. Please try again.';
  }
}
