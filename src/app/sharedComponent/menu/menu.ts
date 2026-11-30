import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  items = [
    { label: 'Accueil', link: '/home' },
    { label: 'Profil', link: '/profil' },
    { label: 'Conférences', link: '/list' },
    { label: 'Amis', link: '/amis' },
    { label: 'Notifications', link: '/notifications' },
    { label: 'Admin', link: '/admin' },
  ];

  // met en surbrillance le lien de la page affichée (même après un rechargement)
  active: string =
    this.items.find(i => i.link === window.location.pathname)?.label ?? 'Accueil';

  select(label: string): void {
    this.active = label;
  }
}
