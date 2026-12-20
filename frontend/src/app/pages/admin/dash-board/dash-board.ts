import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Productservices } from '../../../services/productservices';
import { UserServices } from '../../../services/user-services';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-dash-board',
  styleUrl: './dash-board.css',
  templateUrl: './dash-board.html',
})
export class DashBoard {
  users = inject(UserServices);
  products = inject(Productservices);

  refresh() {
    this.users.users.reload();
    this.products.product.reload();
    this.products.product_stats.reload();
  }

  get isLoading() {
    return (
      this.users.users.isLoading() ||
      this.products.product.isLoading() ||
      this.products.product_stats.isLoading()
    );
  }

  get hasError() {
    return (
      this.users.users.error() ||
      this.products.product.error() ||
      this.products.product_stats.error()
    );
  }
}
