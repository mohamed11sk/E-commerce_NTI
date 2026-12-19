import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainLayOut } from './main-lay-out';

describe('MainLayOut', () => {
  let component: MainLayOut;
  let fixture: ComponentFixture<MainLayOut>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayOut],
    }).compileComponents();

    fixture = TestBed.createComponent(MainLayOut);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
