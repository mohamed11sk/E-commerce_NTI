import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { email, FormField, form, required, submit } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toast } from 'ngx-sonner';
import { Apiauth } from '../../../model/apiauth';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [FormField, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthServices);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isSubmitting = signal(false);

  private readonly loginModel = signal<Pick<Apiauth, 'email' | 'password'>>({
    email: '',
    password: '',
  });

  readonly loginForm = form(this.loginModel, (schema) => {
    required(schema.email, { message: 'Email is required.' });
    email(schema.email, { message: 'Enter a valid email address.' });
    required(schema.password, { message: 'Password is required.' });
  });

  onSubmitForm(event: SubmitEvent): void {
    event.preventDefault();
    if (this.isSubmitting()) return;

    submit(this.loginForm, async (result) => {
      this.isSubmitting.set(true);

      try {
        await this.auth.login(result().value());
      } catch (error: unknown) {
        toast.error(this.getErrorMessage(error));
        this.isSubmitting.set(false);
        return;
      }

      this.isSubmitting.set(false);
      toast.success('Logged in successfully.');

      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
      if (returnUrl?.startsWith('/') && !returnUrl.startsWith('//')) {
        await this.router.navigateByUrl(returnUrl);
        return;
      }

      await this.router.navigateByUrl(
        this.auth.getRole() === 'admin' ? '/admin/dashboard' : '/home',
      );
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.error instanceof SyntaxError) {
        return 'The login API returned an invalid response.';
      }

      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return error instanceof Error ? error.message : 'Unable to log in. Please try again.';
  }
}
