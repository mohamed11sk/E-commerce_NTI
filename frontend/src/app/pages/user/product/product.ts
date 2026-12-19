import { Component, inject } from '@angular/core';
import { Productservices } from '../../../services/productservices';
import { Placeholder } from '../../../componat/placeholder/placeholder';
import { Card } from '../../../componat/user/card/card';
import { Router } from '@angular/router';
import { Category } from '../../../componat/product/category/category';
import { Sort } from '../../../componat/product/sort/sort';
import { Search } from '../../../componat/product/search/search';
import { Pagination } from '../../../componat/product/pagination/pagination';

@Component({
  imports: [Placeholder, Card, Category, Sort, Search, Pagination],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  product = inject(Productservices);
  router = inject(Router);
}
