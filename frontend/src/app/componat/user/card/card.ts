import { CurrencyPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, ɵEmptyOutletComponent } from '@angular/router';
import { ProdutModel } from '../../../model/apiresponse';

@Component({
  imports: [CurrencyPipe, RouterLink],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  product = input<ProdutModel>();
  router  = inject(Router)
}
