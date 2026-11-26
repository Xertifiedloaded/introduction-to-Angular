import { Component, inject, OnInit, signal } from '@angular/core';
import { TodoService } from '../services/todo';
import { Todo as TodoItem } from '../model/todo.type';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {
  http = inject(HttpClient)

  // Inject TodoService using Angular's dependency injection system
  todoService = inject(TodoService);

  // Create a signal that stores an array of Todo objects.
  // signal<TodoItem[]>([]) tells TypeScript the signal contains Todo objects.
  todoItems = signal<TodoItem[]>([]);
  ngOnInit(): void {
    // Retrieve the todo array from the service
    console.log(this.todoService.todoItems);
    // Set the signal's value using the data from the service
    this.todoItems.set(this.todoService.todoItems);
  }
  
}