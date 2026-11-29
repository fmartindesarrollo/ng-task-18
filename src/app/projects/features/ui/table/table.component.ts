import { Component, inject, input } from '@angular/core';
import { Project, ProjectService } from '../../../data-access/project.service';
import {RouterLink} from '@angular/router';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './table.component.html',
})
export class TableComponent {
  private _projectService = inject(ProjectService);

  public projects = input.required<Project[]>();

  onClickEliminar(idProject: string) {
    toast.warning('¿Estás seguro de que quieres eliminar este proyecto?', {
      duration: 10000,
      action: {
        label: 'Eliminar',
        onClick: () => void this.eliminarProyecto(idProject),
      },
      cancel: {
        label: 'Cancelar',
      },
    });
  }

  private async eliminarProyecto(idProject: string) {
    try {
      await this._projectService.delete(idProject);
      toast.success('Proyecto eliminado correctamente');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar el proyecto');
    }
  }
}
