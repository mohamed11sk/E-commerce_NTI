import { Component, inject, input } from '@angular/core';
import { ProdutModel } from '../../../model/apiresponse';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Editproduct } from '../editproduct/editproduct';
import { Deleteproduct } from '../deleteproduct/deleteproduct';
import { Productservices } from '../../../services/productservices';

@Component({
  imports: [],
  selector: 'app-admin-card',
  styleUrl: './admin-card.css',
  templateUrl: './admin-card.html',
})
export class AdminCard {
  data = input<ProdutModel>();
  produtmpdel = inject(Productservices);
  private readonly modalService = inject(NgbModal);

  openEdit(id: string) {
    this.produtmpdel.id.set(id);
    this.modalService.open(Editproduct, { animation: false });
  }
  openDelete(id: string) {
    this.produtmpdel.id.set(id);
    this.modalService.open(Deleteproduct, { animation: false });
  }
}
