import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { ApiresponseAllPRODUCT, ProdutModel } from '../../../model/apiresponse';
import { Productservices } from '../../../services/productservices';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  const products = signal<ApiresponseAllPRODUCT | undefined>(undefined);

  const createProduct = (id: number): ProdutModel => ({
    _id: `product-${id}`,
    name: `Fishing gear ${id}`,
    price: 250 + id,
    category: 'Fishing',
    describtion: 'A dependable choice for a day on the water.',
    slug: `fishing-gear-${id}`,
    image: { url: '/assets/product.jpg', public_id: `product-${id}` },
  });

  beforeEach(async () => {
    products.set(undefined);

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        {
          provide: Productservices,
          useValue: {
            product: {
              value: products,
              error: signal<Error | undefined>(undefined),
              isLoading: signal(false),
              reload: () => undefined,
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display up to four products from the catalog', () => {
    products.set({
      sucuss: true,
      productLength: 5,
      result: 5,
      data: Array.from({ length: 5 }, (_, index) => createProduct(index + 1)),
    });

    fixture.detectChanges();

    const cards = fixture.nativeElement.querySelectorAll('.featured-product-card');
    expect(cards.length).toBe(4);
    expect(fixture.nativeElement.textContent).toContain('Fishing gear 1');
  });
});
