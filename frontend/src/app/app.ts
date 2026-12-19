import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Fotter } from './componat/user/fotter/fotter';
import { NgxSonnerToaster } from 'ngx-sonner';

@Component({
  imports: [RouterOutlet  ,NgxSonnerToaster],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('final_Project');
}
