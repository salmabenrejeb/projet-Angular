import { Component } from '@angular/core';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  notifications: string[] = [
    'Nouvelle conférence : Angular 21 conference',
    'Signals workshop bientôt complet',
  ];
  showList: boolean = false;

  toggle(): void {
    this.showList = !this.showList;
  }
}
