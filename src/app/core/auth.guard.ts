import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '../shared/data-access/auth-state.service';
import { inject } from '@angular/core';
import { map, Observable } from 'rxjs';

// Guard de ruta para rutas privadas (requieren autenticación)
export const privateGuard = (): CanActivateFn => {
  // Función que se ejecuta para determinar si la ruta puede ser activada
  return () => {
    // Inyectamos el Router y el AuthStateService para poder redirigir y obtener el estado de autenticación
    const router = inject(Router);
    const authStateService = inject(AuthStateService);

    // Retornamos un Observable que emite true si el usuario está autenticado, o false y redirige al login si no lo está
    return authStateService.authState$.pipe(
      map((state) => {
        if (state) {
          return true;
        } else {
          router.navigateByUrl('/auth/sign-in');
          return false;
        }
      }),
    );
  };
};

// Guard de ruta para rutas públicas (no requieren autenticación)
export const publicGuard = (): CanActivateFn => {
  return () => {
    // Inyectamos el Router y el AuthStateService para poder redirigir y obtener el estado de autenticación
    const _router = inject(Router);
    const _authStateService = inject(AuthStateService);

    // Retornamos un Observable que emite true si el usuario no está autenticado, o false y redirige a la página de tareas si lo está
    return _authStateService.authState$.pipe(
      map((state) => {
        if (state) {
          _router.navigateByUrl('/projects');
          return false;
        } else {
          return true;
        }
      }),
    );
  };
};
