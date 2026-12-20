import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Router } from '@angular/router';
import { AuthServices } from '../../../services/auth-services';

@Component({
  imports: [RouterLink ,RouterLinkActive],
  selector: 'app-said-ar',
  styleUrl: './said-ar.css',
  templateUrl: './said-ar.html',
})
export class SaidAr {
  readonly auth = inject(AuthServices);
  private readonly router = inject(Router);

  logout(): void {
    this.auth.removetoken();
    void this.router.navigateByUrl('/auth/login');
  }
}
