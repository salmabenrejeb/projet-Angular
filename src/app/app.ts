import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './sharedComponent/footer/footer';
import { Header } from './sharedComponent/header/header';
import { Menu } from './sharedComponent/menu/menu';

@Component({
  imports: [RouterOutlet, Header, Menu, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('test');
}
