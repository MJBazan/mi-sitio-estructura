import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Permite usar directivas como *ngFor o *ngIf
import { RouterModule } from '@angular/router'; // Indispensable para que funcione [routerLink]

@Component({
  // Selector de la página mapa del sitio.
  selector: 'app-mapa-sitio',
  standalone: true, // Lo marcamos como standalone para que sea independiente
  imports: [CommonModule, RouterModule], // Inyectamos las herramientas de navegación
  templateUrl: './mapa-sitio.html',
  styleUrl: './mapa-sitio.css',
})
export class MapaSitio {
  // Lógica para mostrar la estructura completa del sitio.
  
  // Opcional: Podrías definir un arreglo para renderizar los enlaces dinámicamente
  fechaActualizacion: string = 'Febrero 2026';
}
