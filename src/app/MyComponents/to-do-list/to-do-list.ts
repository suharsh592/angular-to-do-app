import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todo } from '../../Todo';
import {CommonModule} from '@angular/common'
import { TodoItem } from "../todo-item/todo-item";
import { AddTodo } from "../add-todo/add-todo";

@Component({
  selector: 'app-to-do-list',
  standalone: true,
  imports: [ CommonModule, TodoItem, AddTodo],
  templateUrl: './to-do-list.html',
  styleUrl: './to-do-list.css',
})
export class ToDoListComponent {
  todos:Todo[]=[];

  addTodo(todo:Todo){
    console.log("Adding todo", todo);
    this.todos.push(todo);
  }
  deleteTodo(todo: Todo){
    console.log("the event has been listened");
    this.todos = this.todos.filter(t => t !== todo);
  }

}
