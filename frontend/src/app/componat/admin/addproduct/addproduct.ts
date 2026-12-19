import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AdminForm } from '../admin-form/admin-form';
import { Productservices } from '../../../services/productservices';
import { toast } from 'ngx-sonner';

@Component({
  imports: [AdminForm],
  selector: 'app-addproduct',
  styleUrl: './addproduct.css',
  templateUrl: './addproduct.html',
})
export class Addproduct {
  readonly modal = inject(NgbActiveModal);
  productServices = inject(Productservices);
  async addproduct(data: FormData) {
    try {
      console.log(data);
      const response = await this.productServices.CreatProduct(data);
      this.modal.close(response);
      toast.success('Event has been created');
    } catch (error) {
      console.error('Failed to create product:', error);
      toast.error(`erorr create produxt + ${error}`);
    }
  }
}
