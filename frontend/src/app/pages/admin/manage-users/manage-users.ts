import { Component, inject } from '@angular/core';
import { UserServices } from '../../../services/user-services';

@Component({
  imports: [],
  selector: 'app-manage-users',
  styleUrl: './manage-users.css',
  templateUrl: './manage-users.html',
})
export class ManageUsers {
  users = inject(UserServices);

  async softDelete(id: string, name: string) {
    if (!window.confirm(`Move "${name}" to deleted users?`)) return;
    await this.users.SoftDelete(id);
  }

  async deleteUser(id: string, name: string) {
    if (!window.confirm(`Permanently delete "${name}"? This cannot be undone.`)) return;
    await this.users.Delete(id);
  }
}
