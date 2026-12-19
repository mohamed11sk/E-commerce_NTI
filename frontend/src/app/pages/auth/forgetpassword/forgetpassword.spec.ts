import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { AuthServices } from '../../../services/auth-services';
import { Forgetpassword } from './forgetpassword';

describe('Forgetpassword', () => {
  let component: Forgetpassword;
  let fixture: ComponentFixture<Forgetpassword>;
  let authService: { requestPasswordReset: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    authService = { requestPasswordReset: vi.fn().mockResolvedValue({}) };

    await TestBed.configureTestingModule({
      imports: [Forgetpassword],
      providers: [provideRouter([]), { provide: AuthServices, useValue: authService }],
    }).compileComponents();

    fixture = TestBed.createComponent(Forgetpassword);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should request password recovery for a valid email', async () => {
    const email: HTMLInputElement = fixture.nativeElement.querySelector('#recovery-email');
    email.value = 'alex@example.com';
    email.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.requestPasswordReset).toHaveBeenCalledWith({
      email: 'alex@example.com',
    });
  });
});
