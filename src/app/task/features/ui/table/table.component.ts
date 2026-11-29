import { Component, inject, input } from '@angular/core';
import { Task, TaskService } from '../../../data-access/task.service';
import { RouterLink } from '@angular/router';
import {toast} from 'ngx-sonner';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './table.component.html',
  styles: ``
})
export class TableComponent {

  private _taskService = inject(TaskService);

  public tasks = input.required<Task[]>();
  public projectId = input.required<string>();

  async onClickEliminar(idProject: string) {
    toast.warning('¿Estás seguro de que quieres eliminar este proyecto?', {
      duration: 10000,
      action: {
        label: 'Eliminar',
        onClick: () => void this.deleteTask(idProject),
      },
      cancel: {
        label: 'Cancelar',
      },
    });
  }

  private async deleteTask(idProject: string) {
    try{
      await this._taskService.delete(this.projectId(), idProject);
      toast.success('Tarea eliminada correctamente');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar la tarea');
    }
  }
}
