import { Injectable } from '@angular/core';
import { conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  list: conference[] = [
    {
      id: 1,
      title: 'Angular 21 conference',
      description: "Découverte des nouveautés d'Angular 21.",
      date: new Date('2027-11-15'),
      place: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25,
    },
    {
      id: 2,
      title: 'Signals workshop',
      description: 'Atelier pratique sur les signals.',
      date: new Date('2027-11-30'),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web conference',
      description: 'Les tendances du développement web.',
      date: new Date('2027-11-20'),
      place: 'Sousse',
      maxParticipants: 40,
      nbParticipants: 40,
    },
    {
      id: 4,
      title: 'Ancienne conference',
      description: "Conférence déjà passée (ne doit pas s'afficher).",
      date: new Date('2025-01-10'),
      place: 'Tunis',
      maxParticipants: 20,
      nbParticipants: 10,
    },
  ];
}
