import { Component } from '@angular/core';
import { UserProfile } from '../../sharedComponent/user-profile/user-profile';
import { Friends } from '../../sharedComponent/friends/friends';
import { Notifications } from '../../sharedComponent/notifications/notifications';

@Component({
  imports: [UserProfile, Friends, Notifications],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
