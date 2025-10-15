import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaPeliculasComponent } from './Components/lista-peliculas/lista-peliculas.component';
import { PeliculaDetallesComponent } from './Components/detalles-peliculas/detalles-peliculas.component';
import { ListaTareasComponent } from './Components/lista-tareas/lista-tareas.component';

export const routes: Routes = [
{ path: '', redirectTo: 'movies', pathMatch: 'full' },
{ path: 'movies', component: ListaPeliculasComponent },
{ path: 'movies/:id', component: PeliculaDetallesComponent },
{ path: 'tasks', component: ListaTareasComponent },
{ path: '**', redirectTo: 'movies' }
];

@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule {}