import { HttpClient, httpResource } from '@angular/common/http';
import { debounced, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiresponseAllUSER, ApiresponseUSER } from '../model/apiuser';

@Injectable({
  providedIn: 'root',
})
export class UserServices {
  private readonly url = `${environment.apiUrl}/users`;
  private readonly http = inject(HttpClient);

  search = signal('');
  debounceSearch = debounced(this.search, 300);
  page = signal(1);
  limit = signal(20);

  users = httpResource<ApiresponseAllUSER>(() => ({
    url: this.url,
    params: {
      ...(this.debounceSearch.value() && { search: this.debounceSearch.value() }),
      page: this.page(),
      limit: this.limit(),
    },
  }));

  id = signal<string | undefined>(undefined);

  userDetails = httpResource<ApiresponseUSER>(() => {
    const id = this.id();
    return id ? `${this.url}/${encodeURIComponent(id)}` : undefined;
  });

  async SoftDelete(id: string) {
    if (!id) throw new Error('User ID is required.');
    const response = await firstValueFrom(
      this.http.patch(`${this.url}/${encodeURIComponent(id)}/softdelete`, {}),
    );
    this.users.reload();
    return response;
  }

  async Delete(id: string) {
    if (!id) throw new Error('User ID is required.');
    const response = await firstValueFrom(
      this.http.delete(`${this.url}/${encodeURIComponent(id)}`),
    );
    this.users.reload();
    return response;
  }
}
