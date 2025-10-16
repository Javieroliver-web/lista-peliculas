import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MoviesService, Movie } from '../../Services/movies.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.component.html'
})
export class MovieListComponent {
  movies: Movie[] = [];

  constructor(private movieService: MoviesService, private router: Router) {
    this.movies = this.movieService.getMovies();
  }

  goToDetail(id: number): void {
    this.router.navigate(['/movies', id]);
  }
}