import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Forgetpasswordcls } from './forgetpasswordcls';

describe('Forgetpasswordcls', () => {
  let component: Forgetpasswordcls;
  let fixture: ComponentFixture<Forgetpasswordcls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Forgetpasswordcls],
    }).compileComponents();

    fixture = TestBed.createComponent(Forgetpasswordcls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
