import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks: Task[] = [
    { id: 1, title: 'Preparar la clase de Angular', completed: true },
    { id: 2, title: 'Corregir ejercicios de TypeScript', completed: false },
    { id: 3, title: 'Revisar proyecto Firebase', completed: false }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  toggleTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  }
}
