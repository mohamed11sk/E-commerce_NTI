import { Component } from '@angular/core';
import { Navbar } from '../../componat/user/navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { SaidAr } from '../../componat/admin/said-ar/said-ar';

@Component({
  imports: [ RouterOutlet, SaidAr],
  selector: 'app-admin-lay-out',
  styleUrl: './admin-lay-out.css',
  templateUrl: './admin-lay-out.html',
})
export class AdminLayOut {}
