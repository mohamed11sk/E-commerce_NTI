import { Component, inject } from '@angular/core';
import { Productservices } from '../../../services/productservices';
import { AdminCard } from '../../../componat/admin/admin-card/admin-card';
import { Addproduct } from '../../../componat/admin/addproduct/addproduct';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [AdminCard],
  selector: 'app-manageproduct',
  styleUrl: './manageproduct.css',
  templateUrl: './manageproduct.html',
})
export class Manageproduct {
  product = inject(Productservices);

  produtmpdel = inject(Productservices);
  private readonly modalService = inject(NgbModal);

  openAdd() {
    this.produtmpdel.id.set(undefined);
    this.modalService.open(Addproduct, { animation: false });
  }
}
