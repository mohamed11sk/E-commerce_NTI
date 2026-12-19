import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Productservices } from '../../../services/productservices';

@Component({
  imports: [FormsModule],
  selector: 'app-category',
  styleUrl: './category.css',
  templateUrl: './category.html',
})
export class Category {
  readonly productservices = inject(Productservices);
}
