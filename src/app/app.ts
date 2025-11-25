
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgForOf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Todo-app';
  welcome = 'Bienvenido a mi primera app con angular';
  tasks = [
    'Instalar angula cI',
    'Crear proyecto',
    'Crear componentes'
  ];
}