import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TasksService, Task } from '../../Services/tasks.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {
  tasks: Task[] = [];

  constructor(private tasksService: TasksService) {
    this.tasks = this.tasksService.getTasks();
  }

  toggle(id: number): void {
    this.tasksService.toggleTask(id);
  }
}