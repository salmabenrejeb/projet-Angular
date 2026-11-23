import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { conference } from '../../models/conference';
import { ConferenceList } from '../../models/conference-list';
import { ConferenceCard } from '../../sharedComponent/conference-card/conference-card';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, ConferenceCard],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {
  list: conference[] = [];
  searchTitle: string = '';

  ngOnInit() {
    this.list = new ConferenceList().list;
  }

  // conférences à venir + recherche par morceau de titre
  get filteredList(): conference[] {
    const now = new Date();
    const search = this.searchTitle.toLowerCase();
    return this.list.filter(c =>
      c.date >= now && c.title.toLowerCase().includes(search)
    );
  }
}
