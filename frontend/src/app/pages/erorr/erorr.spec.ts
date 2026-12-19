import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Erorr } from './erorr';

describe('Erorr', () => {
  let component: Erorr;
  let fixture: ComponentFixture<Erorr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Erorr],
    }).compileComponents();

    fixture = TestBed.createComponent(Erorr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
