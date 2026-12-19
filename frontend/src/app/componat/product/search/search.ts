import { Component, inject } from '@angular/core';
import { Productservices } from '../../../services/productservices';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-search',
  styleUrl: './search.css',
  templateUrl: './search.html',
})
export class Search {
  readonly productservices = inject(Productservices);

}
