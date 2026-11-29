import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from '@angular/fire/auth';

export interface User {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private _auth = inject(Auth);


  singUp(user: User): Promise<any> {
    return createUserWithEmailAndPassword(this._auth, user.email, user.password);
  }

  singIn(user: User): Promise<any> {
    return signInWithEmailAndPassword(this._auth, user.email, user.password);
  }

  signInWithGoogle(): Promise<any> {
    // Create an instance of the Google provider object
    const provider = new GoogleAuthProvider();
    return signInWithPopup(this._auth, provider);
  }
}
