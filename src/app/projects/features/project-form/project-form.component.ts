import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Location } from '@angular/common';
import {
  Project,
  ProjectCreate,
  ProjectService,
} from '../../data-access/project.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './project-form.component.html',
  providers: [ProjectService],
})
export default class ProjectFormComponent {
  private _formBuilder = inject(FormBuilder);
  private _projectService = inject(ProjectService);
  private _router = inject(Router);

  idProject = input<string | undefined>();

  //Controla cuando se está ejecutando una operación pendiente de finalizar
  loading = signal(false);

  form = this._formBuilder.group({
    title: this._formBuilder.control('', Validators.required),
    description: this._formBuilder.control('', Validators.maxLength(40)),
  });

  constructor(private location: Location) {
    effect(() => {
      const projectId = this.idProject();
      if (projectId) {
        this.getProject(projectId);
      }
    });
  }

  async getProject(id: string) {
    //Llama al servicio para recuperar el proyecto a partir del id
    const projectSnapshot = await this._projectService.getProject(id);

    if (!projectSnapshot) {
      return;
    }

    //Recupera los datos del proyecto y los guarda en una constante de tipo Project(Proyecto)
    const project = projectSnapshot.data() as Project;

    //Actualiza los datos del formulario a partir de los datos del proyecto recuperados
    this.form.patchValue(project);
  }

  async submit() {
    if (this.form.invalid) {
      return;
    }

    try {
      this.loading.set(true);

      //Crear un objeto de tipo Project a partir de los datos del formulario
      const project: ProjectCreate = {
        title: this.form.value.title ?? '',
        description: this.form.value.description ?? '',
      };

      const projectId = this.idProject();
      if (projectId) {
        //Si existe un id de proyecto, se llama al servicio para actualizar el proyecto existente
        await this._projectService.update(project, projectId);
      } else {
        //Si no existe un id de proyecto, se llama al servicio para crear un nuevo proyecto
        await this._projectService.create(project);
      }

      toast.success(
        `Proyecto ${projectId ? 'actualizado' : 'creado'} correctamente`,
      );
      this._router.navigate(['/projects'], { queryParamsHandling: 'preserve' });
    } catch (error) {
      console.error('Error al guardar el proyecto:', error);
      toast.error('Error al guardar el proyecto');
    } finally {
      this.loading.set(false);
    }
  }

  /**
   * Retorna a la página de proyectos
   */
  goBack() {
    this.location.back();
  }
}
