import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Manageproduct } from './manageproduct';

describe('Manageproduct', () => {
  let component: Manageproduct;
  let fixture: ComponentFixture<Manageproduct>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Manageproduct],
    }).compileComponents();

    fixture = TestBed.createComponent(Manageproduct);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
