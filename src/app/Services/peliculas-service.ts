import { Injectable } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  director: string;
  year: number;
  synopsis: string;
}

@Injectable({ providedIn: 'root' })
export class MoviesService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'Inception',
      director: 'Christopher Nolan',
      year: 2010,
      synopsis: 'Un ladrón que roba secretos a través de los sueños...'
    },
    {
      id: 2,
      title: 'Interstellar',
      director: 'Christopher Nolan',
      year: 2014,
      synopsis: 'Un grupo de astronautas viaja a través de un agujero de gusano...'
    },
    {
      id: 3,
      title: 'The Matrix',
      director: 'Wachowski Sisters',
      year: 1999,
      synopsis: 'Un hacker descubre la verdad sobre su mundo...'
    }
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies.find(m => m.id === id);
  }
}
