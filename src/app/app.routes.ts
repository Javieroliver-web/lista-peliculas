import { Routes } from '@angular/router';
import { MovieListComponent } from './Components/movie-list/movie-list.component';
import { MovieDetailComponent } from './Components/movie-detail/movie-detail.component';
import { TaskListComponent } from './Components/task-list/task-list.component';

export const routes: Routes = [
{ path: '', component: MovieListComponent },
{ path: 'movies/:id', component: MovieDetailComponent },
{ path: 'tasks', component: TaskListComponent },
{ path: '**', redirectTo: '' }
];