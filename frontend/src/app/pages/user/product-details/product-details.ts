import { Component, inject, input, OnInit } from '@angular/core';
import { Productservices } from '../../../services/productservices';
import { Placeholder } from '../../../componat/placeholder/placeholder';
import { Card } from '../../../componat/user/card/card';
import { Router } from '@angular/router';

@Component({
  imports: [Placeholder, Card],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  Productservices = inject(Productservices);
  id = input<string>();
  router = inject(Router)

  ngOnInit(): void {
  this.Productservices.id.set(this.id())
  }
}
