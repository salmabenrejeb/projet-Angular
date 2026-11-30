import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  imports: [DatePipe, UpperCasePipe, RouterLink],
  selector: 'app-detail-conference',
  styleUrl: './detail-conference.css',
  templateUrl: './detail-conference.html',
})
export class DetailConference {
  conference: conference | undefined;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.conference = this.conferenceService.list.find(c => c.id === id);
  }
}
