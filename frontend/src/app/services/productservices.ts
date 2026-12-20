import { HttpClient, httpResource } from '@angular/common/http';
import { debounced, inject, Service, signal } from '@angular/core';
import { environment } from '../../environments/environment';
import {
  Apiresponse,
  ApiresponseAllPRODUCT,
  ApiresponseProductStats,
  ProdutModel,
} from '../model/apiresponse';
import { firstValueFrom } from 'rxjs';

@Service()
export class Productservices {
  private url = `${environment.apiUrl}/data`;
  id = signal<string | undefined>(undefined);
  http = inject(HttpClient);
  category = signal('');
  search = signal('');
  DebounceSrearch = debounced(this.search, 300);
  sort = signal('');
  pagination = signal('');
  limit = signal(10);
  page = signal(1);

  product = httpResource<ApiresponseAllPRODUCT>(() => ({
    url: `${this.url}`,
    params: {
      ...(this.category() && { category: this.category() }),
      ...(this.sort() && { sort: this.sort() }),
      ...(this.DebounceSrearch.value() && { search: this.DebounceSrearch.value() }),
      ...(this.pagination() && { pagination: this.pagination() }),
      ...(this.limit() && { limit: this.limit() }),
      ...(this.page() && { page: this.page() }),
    },
  }));
  product_details = httpResource<Apiresponse<ProdutModel>>(() => {
    const id = this.id();
    return id ? `${this.url}/${encodeURIComponent(id)}` : undefined;
  });
  product_stats = httpResource<ApiresponseProductStats>(() => `${this.url}/getstates`);

  async CreatProduct(product: FormData) {
    const res = await firstValueFrom(this.http.post(this.url, product));
    this.product.reload();
    return res;
  }
  async UpdateProduct(product: FormData) {
    const id = this.id();
    if (!id) {
      throw new Error('Product ID is required to update a product.');
    }

    const res = await firstValueFrom(
      this.http.patch(`${this.url}/${encodeURIComponent(id)}`, product),
    );
    this.product.reload();
    return res;
  }
  async SoftDelete() {
    const id = this.id();
    if (!id) {
      throw new Error('Product ID is required to delete a product.');
    }

    const res = await firstValueFrom(
      this.http.patch(`${this.url}/${encodeURIComponent(id)}/softdeletproduct`, {}),
    );
    this.product.reload();
    return res;
  }
  async Delete() {
    const id = this.id();
    if (!id) {
      throw new Error('Product ID is required to delete a product.');
    }
    const res = await firstValueFrom(this.http.delete(`${this.url}/${encodeURIComponent(id)}`));
    this.product.reload();
    return res;
  }
}
