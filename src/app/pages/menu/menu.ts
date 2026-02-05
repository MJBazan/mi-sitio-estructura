import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Para usar directivas como *ngIf si es necesario
import { RouterModule } from '@angular/router'; // Indispensable para que los enlaces funcionen

@Component({
  // Selector de la página de menú.
  selector: 'app-menu',
  standalone: true, // Lo definimos como standalone para que sea independiente
  imports: [CommonModule, RouterModule], // Cargamos los módulos de navegación
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  // Lógica para mostrar las opciones del menú.

  /**
   * Esta propiedad podría usarse para colapsar el menú automáticamente
   * en dispositivos móviles después de hacer clic.
   */
  isMenuCollapsed = true;

  toggleMenu() {
    this.isMenuCollapsed = !this.isMenuCollapsed;
  }
}