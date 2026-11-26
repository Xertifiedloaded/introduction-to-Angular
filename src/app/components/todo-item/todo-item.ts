import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Todo as TodoItem } from '../../model/todo.type';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class Todo implements OnInit {
  // Inject Angular HttpClient
  http = inject(HttpClient);
  // Signal for storing todos fetched from API
  todoItems = signal<TodoItem[]>([]);

  ngOnInit(): void {
    // Send GET request to API
    this.http
      .get<TodoItem[]>('https://jsonplaceholder.typicode.com/todos')
      .subscribe({
        next: (data) => {
          // Update signal with API response
          this.todoItems.set(data);

          console.log('Todos fetched:', data);
        },
        error: (error) => {
          // Handle API errors
          console.error('Failed to fetch todos:', error);
        },
      });
  }
}