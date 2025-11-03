import { Injectable } from '@angular/core';
import exampledata from '../../data/sample-music-data.json';
import { Artist } from './../models/artists.model';
import { Album } from '../models/albums.model';

@Injectable({ providedIn: 'root' })
export class MusicServiceService {

  // Load the sample album data from the JSON file into memory
  albums: Album[] = exampledata;

  /**
   * Retrieves a list of unique artists from the album dataset.
   * @returns An array of Artist objects with distinct artist names.
   */
  public getArtists(): Artist[] {
    let artists: Artist[] = [];
    let artistSet = new Set<string>();

    // Use a Set to eliminate duplicate artist names
    this.albums.forEach(a => artistSet.add(a.artist));

    // Convert Set entries into Artist objects
    artistSet.forEach(a => artists.push({ artist: a }));
    return artists;
  }

  /**
   * Returns the full list of albums currently stored.
   * @returns An array of Album objects.
   */
  public getAlbums(): Album[] {
    return this.albums;
  }

  /**
   * Retrieves albums for a specific artist.
   * @param artistName The name of the artist to filter by.
   * @returns An array of Album objects belonging to the specified artist.
   */
  public getAlbumsOfArtist(artistName: string): Album[] {
    let albums: Album[] = [];

    this.albums.forEach(album => {
      if (album.artist === artistName) {
        albums.push(album);
      }
    });

    return albums;
  }

  /**
   * Adds a new album to the list.
   * @param album The Album object to add.
   * @returns 1 (always), indicating success.
   */
  public createAlbum(album: Album): number {
    this.albums.push(album);
    return 1;
  }

  /**
   * Updates an existing album, identified by albumId.
   * @param album The updated Album object.
   * @returns 0 if update is successful, -1 if the album is not found.
   */
  public updateAlbum(album: Album): number {
    for (let i = 0; i < this.albums.length; ++i) {
      if (this.albums[i].albumId === album.albumId) {
        this.albums.splice(i, 1, album);
        return 0;
      }
    }
    return -1;
  }

  /**
   * Deletes an album from the list based on albumId.
   * @param id The ID of the album to delete.
   * @returns 0 if deletion is successful, -1 if the album is not found.
   */
  public deleteAlbum(id: number): number {
    for (let i = 0; i < this.albums.length; ++i) {
      if (this.albums[i].albumId === id) {
        this.albums.splice(i, 1);
        return 0;
      }
    }
    return -1;
  }
}
