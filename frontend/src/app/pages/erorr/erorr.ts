import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-erorr',
  styleUrl: './erorr.css',
  templateUrl: './erorr.html',
})
export class Erorr {
  constructor(private roter: Router) {}
  backhome() {
    this.roter.navigate(['/home']);
  }
}
