import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toast } from 'ngx-sonner';
import { AuthServices } from '../../../services/auth-services';
import { Apiauth } from '../../../model/apiauth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly auth = inject(AuthServices);
  private readonly router = inject(Router);

  private readonly navbarNav = viewChild<ElementRef<HTMLElement>>('navbarNav');
  private readonly navbarToggler = viewChild<ElementRef<HTMLButtonElement>>('navbarToggler');

  readonly profileOpen = signal(false);
  readonly profileLoading = signal(false);
  readonly profile = signal<Pick<Apiauth, 'name' | 'email' | 'role'> | null>(null);

  closeNavbar(): void {
    const navEl = this.navbarNav()?.nativeElement;
    const togglerEl = this.navbarToggler()?.nativeElement;
    navEl?.classList.remove('show');
    togglerEl?.classList.add('collapsed');
    togglerEl?.setAttribute('aria-expanded', 'false');
  }

  async openProfile(): Promise<void> {
    if (!this.auth.isLoggedIn()) {
      await this.router.navigateByUrl('/auth/login');
      return;
    }

    if (this.profileLoading()) return;

    if (this.profileOpen()) {
      this.profileOpen.set(false);
      return;
    }

    this.profileOpen.set(true);
    if (this.profile()) return;

    const email = this.auth.getLoginEmail();
    if (!email) {
      toast.error('Please sign in again to load your profile.');
      this.auth.removetoken();
      await this.router.navigateByUrl('/auth/login');
      return;
    }

    this.profileLoading.set(true);
    try {
      const response = await this.auth.getprofile({ email });
      if (!response.success) throw new Error('Unable to load your profile.');
      this.profile.set(response.data);
    } catch (error: unknown) {
      this.profileOpen.set(false);
      toast.error(this.getErrorMessage(error));
    } finally {
      this.profileLoading.set(false);
    }
  }

  logout(): void {
    this.auth.removetoken();
    this.profile.set(null);
    this.profileOpen.set(false);
    void this.router.navigateByUrl('/auth/login');
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.error instanceof SyntaxError) {
        return `Profile API returned HTML instead of JSON. Check the endpoint and method for ${error.url ?? 'the profile request'}.`;
      }

      const message = error.error?.message;
      if (typeof message === 'string' && message.trim()) return message;
    }

    return error instanceof Error
      ? error.message
      : 'Unable to load your profile. Please try again.';
  }
}
