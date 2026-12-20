import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from 'ngx-sonner';
import { isEmailError, isRequired } from '../../utils/validators';
import { AuthService } from '../../data-access/auth.service';
import { Router, RouterLink } from '@angular/router';
import { GoogleButtonComponent } from '../../ui/google-button/google-button.component';
import { BrandComponent } from '../../../shared/ui/brand.component';

interface FormSigIn {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
}

/**
 * Componente que controla el inicio de sesión.
 */
@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, GoogleButtonComponent, BrandComponent],
  templateUrl: './sign-in.component.html',
  styles: ``
})

export default class SignInComponent {
  private _formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);
  private _router = inject(Router);

  form = this._formBuilder.group<FormSigIn>({
    email: this._formBuilder.control('', [Validators.required, Validators.email]),
    password: this._formBuilder.control('', Validators.required)
  });

  public async submit() {
    if (this.form.invalid) {
      toast.error("No ha se ha completado correctamente el formulario");
      return;
    }

    try {
      const { email, password } = this.form.value;
      await this._authService.singIn({ email: email!, password: password! });
      toast.success("Bienvenido de nuevo");
      this._router.navigate(['/projects']);
    } catch (error) {
      console.error(error);
      toast.error("Ha ocurrido un error al iniciar sesión");
    }

  }

  public async handleGoogleSignIn() {
    try {
      await this._authService.signInWithGoogle();
      toast.success("Bienvenido de nuevo");
      this._router.navigate(['/projects']);
    } catch (error) {
      console.error(error);
      toast.error("Ha ocurrido un error al iniciar sesión con Google");
    }
  }

  public isRequired(field: 'email' | 'password'): boolean {
    return isRequired(field, this.form);
  }

  public isEmailError(): boolean {
    return isEmailError(this.form);
  }
}
