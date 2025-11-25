
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import {Task} from './../../models/task.models';

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './home.html', 
  styleUrls: ['./home.css'], 
})
export class HomeComponent { 
    tasks = signal<Task[]>([
      {
        id: Date.now(),
        title: 'crear proyecto',
        completed: false  
      },
      {
          id: Date.now(),
        title: 'crear componentes',
        completed: false  
      }
    ]);
    

  changeHandler(event: Event) {
   const input=event.target as HTMLInputElement;
   const newTask = input.value;
   this.addTask(newTask);
  }

  addTask(title:string) {
  const newTask = {
    id: Date.now(),
    title,
    completed: false,
  };
  this.tasks.update((Tasks) => [...Tasks,newTask]);
  }
  
  deleteTask (index:number){
    this.tasks.update((Tasks)=> Tasks.filter((Task,position) => position!== index));

  }

Updatetask(index: number) {
  this.tasks.update((Tasks) => {
    return Tasks.map((Task, position) => {
      if (position === index) {
        return {
          ...Task,                 
          completed: !Task.completed
        };
      }
      return Task;               
    });
  });
}
}
