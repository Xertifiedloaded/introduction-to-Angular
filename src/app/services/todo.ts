import { Injectable } from '@angular/core';
import { Todo } from '../model/todo.type';

@Injectable({
  // Makes this service available application-wide
  providedIn: 'root',
})
export class TodoService {
  // Initial local todo data
  todoItems: Todo[] = [
    {
      title: 'groceries',
      id: 1,
      userId: 1,
      completed: false,
    },
    {
      title: 'wash car',
      id: 2,
      userId: 2,
      completed: true,
    },
  ];
}