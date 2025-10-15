import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService, Movie } from '../../Services/peliculas-service';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-pelicula-detalles',
templateUrl: './detalles-peliculas.component.html',
imports: [CommonModule]
})
export class PeliculaDetallesComponent {
pelicula?: Movie;

constructor(private route: ActivatedRoute, private movieService: MoviesService) {
const id = Number(this.route.snapshot.paramMap.get('id'));
this.pelicula = this.movieService.getMovieById(id);
}
}