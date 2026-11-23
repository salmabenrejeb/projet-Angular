import { Component } from '@angular/core';
import { Header } from './sharedComponent/header/header';
import { Menu } from './sharedComponent/menu/menu';
import { Home } from './pages/home/home';
import { Footer } from './sharedComponent/footer/footer';
import { ListConf } from './pages/list-conf/list-conf';

@Component({
  imports: [Header, Menu, Home, Footer, ListConf],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
