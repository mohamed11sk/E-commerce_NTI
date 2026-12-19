import { Component, inject, input } from '@angular/core';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { Productservices } from '../../../services/productservices';

@Component({
  imports: [NgbPagination],
  selector: 'app-pagination',
  styleUrl: './pagination.css',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly productservices = inject(Productservices);
  readonly collectionSize = input(0);
}
