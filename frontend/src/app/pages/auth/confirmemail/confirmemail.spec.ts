import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import { AuthServices } from '../../../services/auth-services';
import { Confirmemail } from './confirmemail';

describe('Confirmemail', () => {
  let component: Confirmemail;
  let fixture: ComponentFixture<Confirmemail>;
  let authService: { confirmEmail: ReturnType<typeof vi.fn> };
  let router: Router;

  beforeEach(async () => {
    sessionStorage.setItem('email', 'test@example.com');
    authService = { confirmEmail: vi.fn().mockResolvedValue({}) };

    await TestBed.configureTestingModule({
      imports: [Confirmemail],
      providers: [provideRouter([]), { provide: AuthServices, useValue: authService }],
    }).compileComponents();

    fixture = TestBed.createComponent(Confirmemail);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should confirm the email and navigate to login', async () => {
    const code: HTMLInputElement = fixture.nativeElement.querySelector('#verification-code');
    code.value = '123456';
    code.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const form: HTMLFormElement = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(authService.confirmEmail).toHaveBeenCalledWith({
      email: 'test@example.com',
      confimOTP: '123456',
    });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/auth/login');
    expect(sessionStorage.getItem('email')).toBeNull();
  });
});
