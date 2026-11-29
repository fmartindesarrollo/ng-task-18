// Layout para las rutas privadas, que se encarga de renderizar el contenido de la ruta correspondiente
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthStateService } from '../data-access/auth-state.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  // El template del layout es simplemente un router-outlet, que es donde se renderizará el contenido de la ruta correspondiente
  template: ` <header class="h-[80px] mb-8 w-full pr-4 pl-4">
      <nav class="flex items-center justify-between h-full">
        <a routerLink="/projects" class="text-white text-2xl font-bold">Gestor de Tareas</a>
        <button
          class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
          type="button"
          (click)="onLogout()"
        >
          Salir
        </button>
      </nav>
    </header>
    <router-outlet />`,
})
export default class LayoutComponent {
  // Inyectamos el Router para poder redirigir al usuario después de cerrar sesión
  private _router = inject(Router);

  // Inyectamos el servicio AuthStateService para manejar el estado de autenticación
  private _authStateService = inject(AuthStateService);

  // Método para manejar el evento de cierre de sesión
  async onLogout() {
    // Llamamos al método logout del servicio AuthStateService para cerrar sesión
    await this._authStateService.logout();

    // Redirigimos al usuario a la página de inicio de sesión después de cerrar sesión
    this._router.navigateByUrl('/auth/sign-in');
  }
}
