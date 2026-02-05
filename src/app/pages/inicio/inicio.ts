import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. Importamos la herramienta de navegación

@Component({
  selector: 'app-inicio',
  standalone: true, // Asegúrate de que diga standalone: true
  // 2. Agregamos RouterModule para que el HTML reconozca los [routerLink]
  imports: [RouterModule], 
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  // Aquí puedes añadir lógica más adelante si lo necesitas
}