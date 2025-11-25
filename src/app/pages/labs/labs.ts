import { Component, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-labs',
  imports: [NgForOf, NgIf],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {
  welcome = 'Bienvenido a mi primera app con angular';
  tasks = signal([
    'Instalar angula cI',
    'Crear proyecto',   
    'Crear componentes',
    'Crea servicios'
  ]);

  name = signal('paula');
  age = 24;
  disabled =true;
  img = 'https://W3schools.com/howto/img_avatar.png';


  person = signal({
    name:'paula',
    age: 15,
    avatar: 'https://W3schools.com/howto/img_avatar.png'
  });

  ClickHandker() {
    alert('Hola');
  }

  changeHandler(event: Event){
    const input= event.target as HTMLInputElement;
    const newValue = input.value;
    this.name.set(newValue);
  }

  keydownHandler(event: KeyboardEvent){
    const input= event.target as HTMLInputElement;
    console.log(input.value);

  }

  changeAge(event: Event){
    const input= event.target as HTMLInputElement;
    const newValue = input.value;
    this.person.update(prevState => {
      return {
        ...prevState,
        age: parseInt(newValue, 10 )
      }
    });
  }

}