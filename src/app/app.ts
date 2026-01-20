import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToDoListComponent } from './MyComponents/to-do-list/to-do-list';
import { TodoItem } from './MyComponents/todo-item/todo-item';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ ToDoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('to-do-app');
  tite=signal('yoyo');
  constructor(){
    setTimeout(()=>{
      this.tite.set('chang ed title');
    }, 2000)
  }
}
