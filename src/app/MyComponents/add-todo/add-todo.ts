import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { Todo } from '../../Todo';

@Component({
  selector: 'app-add-todo',
  imports: [CommonModule,FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  title: string='';
  desc: string='';

  //a event is created caoled as todoADD
  @Output() todoAdd = new EventEmitter<Todo>();// its like heyy partner i have a new todo for you

  addTodo(){
    //validating user input
    if(this.title.trim() === ''|| this.desc.trim() ===''){
      return;
    }
    const newTodo = new Todo(
      Date.now(),
      this.title,
      this.desc,
      true
    );

    this.todoAdd.emit(newTodo);
    //reset form
    this.title='';
    this.desc=''

  }
}
