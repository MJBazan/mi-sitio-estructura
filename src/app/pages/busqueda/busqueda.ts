import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // <-- 1. Cambiamos esto (quitamos NgIf, NgFor, AsyncPipe)
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { SearchApi, SearchFilters } from '../../services/search';
import { SiteItem } from '../../data/site-index';

@Component({
  selector: 'app-busqueda',
  standalone: true,
  // 2. Aquí quitamos los individuales y ponemos CommonModule. 
  // Esto incluye: ngIf, ngFor, async pipe Y TAMBIÉN el famoso ngClass.
  imports: [RouterModule, FormsModule, CommonModule], 
  templateUrl: './busqueda.html',
  styleUrl: './busqueda.css',
})
export class Busqueda {
  // ... el resto de tu código está perfecto y no hace falta tocarlo ...
  // Variables que guardan el estado actual de la pantalla (el "Model" de la vista).

  // Entrada (búsqueda simple)
  query = '';

  // Filtros (búsqueda avanzada)
  filters: SearchFilters = {
    type: 'todos',
    section: 'todas',
  };

  // Datos para filtros que llenan el <select>
  sections: string[] = [];
  // Estas son etiquetas que rellenan el espacio y ayudan al usuario a buscar rápido
  popularQueries: string[] = ['Menú', 'Navegación', 'Mapa', 'Estructura'];

  // Esta función permite que al hacer clic en una etiqueta, se realice la búsqueda
  searchSuggested(term: string): void {
    this.query = term;
    this.doSearch();
  }

  // Resultados (como “API”)
  // El signo de admiración (!) le dice a TypeScript: "Confía en mí, esto se va a inicializar luego, no será null".
  // El signo de pesos ($) al final es una convención para identificar que es un Observable (flujo de datos).
  results$!: Observable<SiteItem[]>;

  /**
   * CONSTRUCTOR
   * Es lo primero que se ejecuta cuando el componente nace.
   * Aquí pedimos nuestras herramientas (Inyección de Dependencias):
   * 1. route: Para leer la barra de direcciones del navegador.
   * 2. api: Nuestro servicio de búsqueda (la navaja suiza que creamos antes).
   */
  constructor(private route: ActivatedRoute, private api: SearchApi) {
    // 1. Llenamos el dropdown de secciones pidiéndoselo a la API.
    this.sections = this.api.getSections();

    // 2. Escuchamos cambios en la URL (por si el usuario refresca o comparte el link).
    // Si la URL es "/busqueda?q=menu", entonces params.get('q') valdrá "menu".
    this.route.queryParamMap.subscribe(params => {
      // El operador ?? significa: "Si lo de la izquierda es null/undefined, usa lo de la derecha".
      const q = params.get('q') ?? '';
      this.query = q;
      // Disparamos la búsqueda automáticamente al entrar.
      this.doSearch();
    });
  }

  // Método que ejecuta la acción de buscar
  doSearch(): void {
    // Le pedimos a la API que busque.
    // Guardamos el Observable (el "paquete en camino") en results$.
    // La vista (el HTML) se encargará de "abrir el paquete" usando el pipe | async.
    this.results$ = this.api.search(this.query, this.filters);
  }

  // Método para reiniciar todo a cero
  clear(): void {
    this.query = '';
    this.filters = { type: 'todos', section: 'todas' };
    this.doSearch();
  }
}
