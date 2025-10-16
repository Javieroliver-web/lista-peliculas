# Lista de Películas y Tareas (Angular 20)

Proyecto didáctico con Angular 20 (standalone components) que incluye dos ejercicios:

- Lista de Películas con detalles (rutas, *ngFor, *ngIf, servicio con mock)
- Lista de Tareas con toggle de completado (*ngFor, *ngIf, *ngClass, servicio con mock)

## Requisitos

- Node.js 18+ (recomendado LTS)
- Angular CLI 20.x instalado globalmente

```bash
npm install -g @angular/cli
```

## Ejecutar en desarrollo

```bash
npm install
ng serve
```

Abre `http://localhost:4200/`.

### Navegación

En `app.component.html` hay dos botones para cambiar entre vistas:

- Películas → ruta `/`
- Tareas → ruta `/tasks`

También puedes navegar directamente escribiendo la URL.

## Estructura relevante

```
src/
  app/
    app.component.ts
    app.component.html
    app.routes.ts
    Components/
      movie-list/
        movie-list.component.ts
        movie-list.component.html
      movie-detail/
        movie-detail.component.ts
        movie-detail.component.html
      task-list/
        task-list.component.ts
        task-list.component.html
    Services/
      movies.service.ts
      tasks.service.ts
```

## Servicios con datos mock

- `Services/movies.service.ts`: expone `getMovies()` y `getMovieById(id)`.
- `Services/tasks.service.ts`: expone `getTasks()` y `toggleTask(id)`.

## Rutas

Definidas en `app.routes.ts`:

- `/` → `MovieListComponent`
- `/movies/:id` → `MovieDetailComponent`
- `/tasks` → `TaskListComponent`

## Prácticas de Angular cubiertas

- Componentes standalone
- Router (rutas y navegación)
- Servicios con datos mock
- Directivas estructurales: `*ngFor`, `*ngIf`, `ng-template`
- Enlace de propiedades y eventos (`[prop]`, `(event)`), `ngClass`

## Scripts útiles

```bash
ng build          # Compilar
ng test           # Unit tests (si están configurados)
ng generate ...   # Scaffolding
```
