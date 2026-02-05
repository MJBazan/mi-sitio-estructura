import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para directivas básicas
import { RouterModule } from '@angular/router'; // Necesario para que funcionen los routerLink

@Component({
  // Selector: <app-breadcrumbs> (diferente al componente compartido 'app-breadcrumb')
  selector: 'app-breadcrumbs',
  standalone: true, // Asegúrate de que sea standalone si no usas NgModules
  imports: [CommonModule, RouterModule], // Añadimos los módulos de Angular
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {
  // Lógica de la página de Breadcrumbs.
  
  // Definimos el nombre de la página para que sea dinámico en el HTML
  paginaActual: string = 'Breadcrumbs';
  
  // Podrías añadir una función para regresar a la página anterior
  regresar() {
    window.history.back();
  }
}