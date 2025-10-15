import { Component } from '@angular/core';
import { TasksService, Task } from '../../Services/tareas-service';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-lista-tareas',
templateUrl: './lista-tareas.component.html',
imports: [CommonModule]
})
export class ListaTareasComponent {
tasks: Task[] = [];

constructor(private tasksService: TasksService) {
this.tasks = this.tasksService.getTasks();
}

toggle(id: number) {
this.tasksService.toggleTask(id);
}
}