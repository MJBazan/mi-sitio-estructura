// Importamos el tipo 'Routes' para definir nuestro mapa de navegación.
import { Routes } from '@angular/router';
// Importamos los componentes que serán nuestras "páginas".
import { Inicio } from './pages/inicio/inicio';
import { ElementosSitio } from './pages/elementos-sitio/elementos-sitio';
import { Menu } from './pages/menu/menu';
import { Breadcrumbs } from './pages/breadcrumbs/breadcrumbs';
import { MapaSitio } from './pages/mapa-sitio/mapa-sitio';
import { Error404 } from './pages/error-404/error-404';
import { Busqueda } from './pages/busqueda/busqueda';

// Definimos el arreglo de rutas.
// Analogía: Es como el índice de un libro o el GPS del coche.
export const routes: Routes = [
  {
    // path: '' significa la ruta raíz (el home).
    path: '',
    component: Inicio,
    pathMatch: 'full',
  },
  {
    // Alias para que el enlace '/inicio' funcione siempre.
    path: 'inicio',
    component: Inicio,
  },
  {
    // Ruta: /elementos-sitio
    path: 'elementos-sitio', 
    component: ElementosSitio,
  },
  {
    // AÑADIMOS ESTA LÍNEA: Así, si un botón busca "elementos", también funcionará.
    path: 'elementos', 
    component: ElementosSitio,
  },
  {
    // Ruta: /menu
    path: 'menu',
    component: Menu,
  },
  {
    // Ruta: /breadcrumbs
    path: 'breadcrumbs',
    component: Breadcrumbs,
  },
  {
    // Ruta: /mapa-sitio
    path: 'mapa-sitio',
    component: MapaSitio,
  },
  {
    // Ruta: /busqueda
    path: 'busqueda',
    component: Busqueda,
  },
  {
    // Ruta: '**' es un comodín (wildcard).
    // NOTA: Esta SIEMPRE debe ir al final.
    path: '**',
    component: Error404,
  },
];