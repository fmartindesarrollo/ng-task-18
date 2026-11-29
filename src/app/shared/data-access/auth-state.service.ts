import { inject, Injectable } from '@angular/core';
import { Auth, authState, getAuth, signOut } from '@angular/fire/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthStateService {
  // Inject the Auth service from AngularFire
  private _auth = inject(Auth);

  // Observable que emite el estado de autenticación del usuario
  get authState$(): Observable<any> {
    // Retornamos el Observable que emite el estado de autenticación del usuario
    return authState(this._auth);
  }

  //
  get currentUser(){
    return getAuth().currentUser;
  }

  // Método para cerrar sesión del usuario
  logout() {
    // Llamamos a la función signOut de AngularFire para cerrar sesión
    return signOut(this._auth);
  }
}
