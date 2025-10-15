import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { Approot } from './main.ts';
import { ListaPeliculasComponent } from './Components/lista-peliculas/lista-peliculas.component';
import { PeliculaDetallesComponent } from './Components/detalles-peliculas/detalles-peliculas.component';
import { ListaTareasComponent } from './Components/lista-tareas/lista-tareas.component';
import { routes } from './app.routes';

@NgModule({
declarations: [
AppComponent,
ListaPeliculasComponent,
PeliculaDetallesComponent,
ListaTareasComponent
],
imports: [
BrowserModule,
FormsModule,
RouterModule.forRoot(routes)
],
bootstrap: [AppComponent]
})
export class AppModule {}