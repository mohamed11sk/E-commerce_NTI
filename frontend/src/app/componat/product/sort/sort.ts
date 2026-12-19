import { Component, inject } from '@angular/core';
import { Productservices } from '../../../services/productservices';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-sort',
  styleUrl: './sort.css',
  templateUrl: './sort.html',
})
export class Sort {
  readonly productservices = inject(Productservices);
}
