import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthServices } from '../../../services/auth-services';
import { Resetpassword } from './resetpassword';

describe('Resetpassword', () => {
  let component: Resetpassword;
  let fixture: ComponentFixture<Resetpassword>;
  let authService: { resetPassword: ReturnType<typeof vi.fn> };
  let router: Router;

  beforeEach(async () => {
    authService = { resetPassword: vi.fn().mockResolvedValue({}) };

    await TestBed.configureTestingModule({
      imports: [Resetpassword],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap({ id: 'test-reset-token' }) } },
        },
        { provide: AuthServices, useValue: authService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Resetpassword);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reset the password and navigate to login', async () => {
    const newPassword: HTMLInputElement = fixture.nativeElement.querySelector('#reset-password');
    const confirmPassword: HTMLInputElement =
      fixture.nativeElement.querySelector('#confirm-password');

    newPassword.value = 'new-password-123';
    confirmPassword.value = 'new-password-123';
    newPassword.dispatchEvent(new Event('input', { bubbles: true }));
    confirmPassword.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.resetPassword).toHaveBeenCalledWith('test-reset-token', {
      password: 'new-password-123',
    });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/auth/login');
  });
});
