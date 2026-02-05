import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Trae directivas como ngIf y ngFor
import { RouterModule } from '@angular/router'; // Por si quieres poner enlaces internos

@Component({
  selector: 'app-elementos-sitio',
  standalone: true, // Indica que el componente se gestiona a sí mismo
  // Añadimos estos dos para que el HTML reconozca las funciones de Angular
  imports: [CommonModule, RouterModule], 
  templateUrl: './elementos-sitio.html',
  styleUrl: './elementos-sitio.css',
})
export class ElementosSitio {
  // Aquí podrías crear una lista de objetos si quisieras automatizar las tarjetas
}