import { FormGroup } from '@angular/forms';

//Verificar si el campo está requerido y ha sido tocado, entonces retornamos true, de lo contrario retornamos false 
export const isRequired = (field: 'email' | 'password', form: FormGroup): boolean => {
    if (field == null) {
        return false;
    }

    //Obtenemos el control del formulario
    const control = form.get(field);
    //Verificamos si el control existe, si ha sido tocado y si tiene el error de requerido
    return control != null && control?.touched && control.hasError('required');
}

//Verificar si el campo de email tiene error de formato y ha sido tocado, entonces retornamos true, de lo contrario retornamos false
export const isEmailError = (form: FormGroup): boolean => {
    const control = form.get('email');
    return control != null && control?.touched && control.hasError('email');
}