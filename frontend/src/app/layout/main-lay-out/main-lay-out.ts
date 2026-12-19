import { Component } from '@angular/core';
import { Navbar } from '../../componat/user/navbar/navbar';
import { Fotter } from '../../componat/user/fotter/fotter';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Navbar , Fotter , RouterOutlet],
  selector: 'app-main-lay-out',
  styleUrl: './main-lay-out.css',
  templateUrl: './main-lay-out.html',
})
export class MainLayOut {}
