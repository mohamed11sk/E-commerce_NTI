import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Productservices } from '../../../services/productservices';
import { toast } from 'ngx-sonner';
import { AdminForm } from '../admin-form/admin-form';

@Component({
  imports: [AdminForm],
  selector: 'app-editproduct',
  styleUrl: './editproduct.css',
  templateUrl: './editproduct.html',
})
export class Editproduct {
  readonly modal = inject(NgbActiveModal);
  productServices = inject(Productservices);
  async Updateproduct(data: FormData) {
    try {
      console.log(data);
      const response = await this.productServices.UpdateProduct(data);

      this.modal.close(response);
      toast.success('Updated Product Sucessfuly');
    } catch (error) {
      toast.error(`erorr Update product + ${error}`);
    }
  }
}
