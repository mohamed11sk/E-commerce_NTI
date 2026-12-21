import { Component, HostListener, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-said-ar',
  styleUrl: './said-ar.css',
  templateUrl: './said-ar.html',
})
export class SaidAr {
  readonly auth = inject(AuthServices);
  private readonly router = inject(Router);
  readonly mobileOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMobileMenu();
  }

  logout(): void {
    this.closeMobileMenu();
    this.auth.removetoken();
    void this.router.navigateByUrl('/auth/login');
  }
}
