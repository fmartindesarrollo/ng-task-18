// Layout para las rutas privadas, que se encarga de renderizar el contenido de la ruta correspondiente
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthStateService } from '../data-access/auth-state.service';
import { BrandComponent } from './brand.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, BrandComponent],
  template: `
    <header
      class="border-b border-linea bg-superficie pt-[env(safe-area-inset-top)]"
    >
      <div
        class="mx-auto flex h-16 w-full max-w-[1080px] items-center justify-between gap-4 px-4 sm:px-5 md:h-[72px]"
      >
        <app-brand />
        <button
          type="button"
          (click)="onLogout()"
          class="inline-flex min-h-11 items-center justify-center rounded-md border border-linea px-4 text-sm font-medium text-tinta transition-colors hover:bg-hover"
        >
          Salir
        </button>
      </div>
    </header>

    <main>
      <router-outlet />
    </main>
  `,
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
