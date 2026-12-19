import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthLayOut } from './auth-lay-out';

describe('AuthLayOut', () => {
  let component: AuthLayOut;
  let fixture: ComponentFixture<AuthLayOut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthLayOut],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthLayOut);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
