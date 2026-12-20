import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from "@angular/forms";
import { isEmailError, isRequired } from '../../utils/validators';
import { AuthService } from '../../data-access/auth.service';
import { toast } from 'ngx-sonner';
import { Router, RouterLink } from '@angular/router';
import { BrandComponent } from '../../../shared/ui/brand.component';

interface FormSigUp {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
}

/**
 * Componente que controla el registro de usuarios.
 */
@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, BrandComponent],
  templateUrl: './sign-up.component.html'
})
export default class SignUpComponent {

  private _formBuilder = inject(FormBuilder);
  private _authService = inject(AuthService);
  private _router = inject(Router);

  form = this._formBuilder.group<FormSigUp>({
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
      await this._authService.singUp({ email: email!, password: password! });
      toast.success("Se ha creado correctamente");
      this._router.navigate(['/projects']);
    } catch (error) {
      console.error(error);
      toast.error("Ha ocurrido un error al crear el usuario");
    }

  }

  public isRequired(field: 'email' | 'password'): boolean {
    return isRequired(field, this.form);
  }

  public isEmailError(): boolean {
    return isEmailError(this.form);
  }
}
