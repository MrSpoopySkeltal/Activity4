import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MusicServiceService } from '../service/music-service.service';
import { Artist } from '../models/artists.model';

@Component({
  selector: 'app-list-artists',
  templateUrl: './list-artists.component.html',
  styleUrls: ['./list-artists.component.css']
})
export class ListArtistsComponent implements OnInit {
  selectedArtist: Artist | null = null;
  artists: Artist[] = [];

  constructor(
    private route: ActivatedRoute,
    private service: MusicServiceService
  ) {}

  ngOnInit(): void {
  this.route.queryParams.subscribe(() => {
    console.log("Getting data...");
    this.artists = this.service.getArtists();
    console.log("Artists returned:", this.artists);
    this.selectedArtist = null;
  });
}


  onSelectArtist(artist: Artist): void {
    this.selectedArtist = artist;
  }
}
