import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskCreate, TaskService } from '../../data-access/task.service';
import { toast } from 'ngx-sonner';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  providers: [TaskService],
})
export default class TaskFormComponent {
  private _formBuilder = inject(FormBuilder);
  private _taskService = inject(TaskService);
  private _router = inject(Router);

  idProject = input.required<string>();
  idTask = input<string | undefined>();

  //Controla cuando se está ejecutando una operación pendiente de finalizar
  loading = signal(false);

  form = this._formBuilder.group({
    title: this._formBuilder.control('', Validators.required),
    completed: this._formBuilder.control(false),
  });

  constructor(private location: Location) {
    effect(() => {
      const taskId = this.idTask();
      if (taskId) {
        this.getTask(taskId);
      }
    });
  }

  async getTask(id: string) {
    //Llama al servicio para recuperar la tarea a partir del id
    const taskSnapshot = await this._taskService.getTask(this.idProject(), id);

    if (!taskSnapshot) {
      return;
    }

    //Recupera los datos de la tarea y los guarda en una constante de tipo Task(Tarea)
    const task = taskSnapshot.data() as Task;

    //Actualiza lod datos del formulario a partir de los datos de la tarea recuperados
    this.form.patchValue(task);
  }

  async submit() {
    if (this.form.invalid) {
      return;
    }

    try {
      this.loading.set(true);

      // Crear un objeto TaskCreate a partir de los valores del formulario
      const task: TaskCreate = {
        title: this.form.value.title ?? '',
        completed: this.form.value.completed ?? false,
      };

      const taskId = this.idTask();
      if (taskId) {
        // Llamar al servicio para actualizar una tarea existente.
        await this._taskService.update(this.idProject(), task, taskId);
      } else {
        // Llamar al servicio para crear la nueva tarea.
        await this._taskService.create(this.idProject(), task);
      }

      toast.success(`Tarea ${taskId ? 'actualizada' : 'creada'} con éxito`);

      this._router.navigate(['/projects', this.idProject(), 'tasks'], {
        queryParamsHandling: 'preserve',
      });
    } catch (error) {
      console.error('Error creando tarea:', error);
      toast.error('Error creando tarea');
    } finally {
      this.loading.set(false);
    }
  }

  //Retorna a la pantalla de Tareas
  goBack() {
    this.location.back();
  }
}
