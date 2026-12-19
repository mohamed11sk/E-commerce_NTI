import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { toast } from 'ngx-sonner';
import { Productservices } from '../../../services/productservices';

@Component({
  imports: [],
  selector: 'app-deleteproduct',
  styleUrl: './deleteproduct.css',
  templateUrl: './deleteproduct.html',
})
export class Deleteproduct {
  readonly modal = inject(NgbActiveModal);
  productServices = inject(Productservices);
  async DeleteProduct() {
    try {
      const response = await this.productServices.SoftDelete();

      this.modal.close(response);
      toast.success('Product deleted successfully.');
    } catch (error) {
      toast.error(`Error deleting product: ${error}`);
    }
  }

 
}
