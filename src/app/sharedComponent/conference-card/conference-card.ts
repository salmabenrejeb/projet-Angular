import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { conference } from '../../models/conference';

@Component({
  selector: 'app-conference-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './conference-card.html',
  styleUrl: './conference-card.css',
})
export class ConferenceCard {
  @Input() conf!: conference;
  showDetails: boolean = false;

  get placesRestantes(): number {
    return this.conf.maxParticipants - this.conf.nbParticipants;
  }

  get buttonClass(): string {
    if (this.placesRestantes === 0) return 'btn-rouge';
    if (this.placesRestantes < 10) return 'btn-orange';
    return 'btn-vert';
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  participate(): void {
    if (this.placesRestantes > 0) {
      this.conf.nbParticipants++;
    }
  }
}
