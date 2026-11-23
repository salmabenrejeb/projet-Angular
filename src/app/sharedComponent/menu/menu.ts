import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  items = [
    { label: 'Accueil', target: '#' },
    { label: 'Profil', target: '#profil' },
    { label: 'Conférences', target: '#conferences' },
    { label: 'Amis', target: '#amis' },
    { label: 'Notifications', target: '#notifications' },
    { label: 'Admin', target: '#admin' },
  ];
  active: string = 'Accueil';

  select(label: string): void {
    this.active = label;
  }
}
