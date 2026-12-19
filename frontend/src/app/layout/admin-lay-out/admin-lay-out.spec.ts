import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminLayOut } from './admin-lay-out';

describe('AdminLayOut', () => {
  let component: AdminLayOut;
  let fixture: ComponentFixture<AdminLayOut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLayOut],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminLayOut);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
