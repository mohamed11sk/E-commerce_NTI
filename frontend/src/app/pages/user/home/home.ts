import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../../componat/user/card/card';
import { Placeholder } from '../../../componat/placeholder/placeholder';
import { Productservices } from '../../../services/productservices';

@Component({
  imports: [Card, Placeholder, RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly products = inject(Productservices);
  readonly featuredProducts = computed(() => this.products.product.value()?.data.slice(0, 4) ?? []);
}
