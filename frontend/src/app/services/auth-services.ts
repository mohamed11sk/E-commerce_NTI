import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import { Apiauth } from '../model/apiauth';
import { firstValueFrom, retry } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/data`;

  currentUser = signal<Apiauth | null>(null);

  // Signup
  async signup(data: Pick<Apiauth, 'name' | 'email' | 'password'>) {
    return firstValueFrom(this.http.post(`${environment.apiUrl}/auth/signup`, data));
  }

  async login(data: Pick<Apiauth, 'email' | 'password'>): Promise<string> {
    const response = await firstValueFrom(
      this.http.post<{ success: boolean; message: string; data: string }>(
        `${environment.apiUrl}/auth/login`,
        data,
      ),
    );

    if (!response.success) {
      throw new Error(response.message || 'Login failed.');
    }

    if (typeof response.data !== 'string' || !response.data.trim()) {
      throw new Error('The login response did not include a valid token.');
    }

    localStorage.setItem('token', response.data);
    localStorage.setItem('auth-email', data.email);
    return response.data;
  }

  // Confirm Email
  async confirmEmail(data: { email: string; confimOTP: string }) {
    return firstValueFrom(this.http.post(`${environment.apiUrl}/auth/confirm-email`, data));
  }

  async requestPasswordReset(data: Pick<Apiauth, 'email'>) {
    return firstValueFrom(this.http.post(`${environment.apiUrl}/auth/forgetpassword`, data));
  }

  // Confirm Password
  async confirnmpassword(data: Pick<Apiauth, 'email' | 'password'>) {
    return firstValueFrom(this.http.post(`${this.apiUrl}/confirm-password`, data));
  }

  async resetPassword(id: string, data: Pick<Apiauth, 'password'>) {
    if (!id.trim()) {
      throw new Error('Reset token is required.');
    }

    return firstValueFrom(
      this.http.post(`${environment.apiUrl}/auth/resetpassword/${encodeURIComponent(id)}`, data),
    );
  }

  // Get Profile
  async getprofile(data: Pick<Apiauth, 'email'>) {
    return firstValueFrom(
      this.http.post<{
        success: boolean;
        data: Pick<Apiauth, 'name' | 'email' | 'role'>;
      }>(`${environment.apiUrl}/auth/getme`, data),
    );
  }
  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  getRole(): 'admin' | 'user' | null {
    const payload: unknown = this.getpayload();

    if (typeof payload !== 'object' || payload === null || !('role' in payload)) {
      return null;
    }

    const role = payload.role;
    if (typeof role !== 'string') return null;

    const normalizedRole = role.toLowerCase();
    return normalizedRole === 'admin' || normalizedRole === 'user' ? normalizedRole : null;
  }

  // Get Token
  gettoken() {
    return localStorage.getItem('token');
  }

  getLoginEmail() {
    return localStorage.getItem('auth-email');
  }

  // Remove Token
  removetoken() {
    localStorage.removeItem('token');
    localStorage.removeItem('auth-email');
  }

  // Get Payload
  getpayload() {
    const token = this.gettoken();

    try {
      if (!token) return null;

      const payload = token.split('.')[1];

      const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));

      return JSON.parse(decoded);
    } catch (error) {
      return null;
    }
  }
}
