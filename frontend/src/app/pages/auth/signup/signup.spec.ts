import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthServices } from '../../../services/auth-services';
import { Signup } from './signup';

describe('Signup', () => {
  let component: Signup;
  let fixture: ComponentFixture<Signup>;
  let authService: { signup: ReturnType<typeof vi.fn> };
  let router: Router;

  beforeEach(async () => {
    authService = { signup: vi.fn().mockResolvedValue({}) };

    await TestBed.configureTestingModule({
      imports: [Signup],
      providers: [provideRouter([]), { provide: AuthServices, useValue: authService }],
    }).compileComponents();

    fixture = TestBed.createComponent(Signup);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not submit an invalid form', async () => {
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.signup).not.toHaveBeenCalled();
  });

  it('should create the account and navigate to email confirmation', async () => {
    const values = {
      'signup-name': 'Alex Example',
      'signup-email': 'alex@example.com',
      'signup-password': 'secure-pass-123',
    };

    for (const [id, value] of Object.entries(values)) {
      const input: HTMLInputElement = fixture.nativeElement.querySelector(`#${id}`);
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }

    fixture.detectChanges();
    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.signup).toHaveBeenCalledWith({
      name: values['signup-name'],
      email: values['signup-email'],
      password: values['signup-password'],
    });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/auth/confirmemail');
  });
});
