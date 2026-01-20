import { Component,Input, EventEmitter, Output } from '@angular/core';
import {CommonModule} from '@angular/common'
import { Todo } from '../../Todo';
@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  @Input() todo!: Todo;
  @Output() todoDelete: EventEmitter<Todo> = new EventEmitter(); 

  onDelete(){
    this.todoDelete.emit(this.todo); 
    console.log("ONCLICK has been triggered");
  }
}
