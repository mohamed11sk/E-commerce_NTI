import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SaidAr } from './said-ar';

describe('SaidAr', () => {
  let component: SaidAr;
  let fixture: ComponentFixture<SaidAr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaidAr],
    }).compileComponents();

    fixture = TestBed.createComponent(SaidAr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
