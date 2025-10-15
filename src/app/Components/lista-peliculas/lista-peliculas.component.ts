import { Component } from '@angular/core';
import { MoviesService, Movie } from '../../Services/peliculas-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-lista-peliculas',
templateUrl: './lista-peliculas.component.html',
imports: [CommonModule]
})
export class ListaPeliculasComponent {
movies: Movie[] = [];

constructor(private movieService: MoviesService, private router: Router) {
this.movies = this.movieService.getMovies();
}

goToDetail(id: number) {
this.router.navigate(['/movies', id]);
}
}