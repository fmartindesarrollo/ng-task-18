import {Component, computed, inject, input, signal} from '@angular/core';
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

  readonly pageSize = 5;
  readonly currentPage = signal(1);
  readonly totalPages = computed(() =>
    Math.ceil(this.projects().length / this.pageSize),
  );
  readonly displayedPage = computed(() =>
    Math.min(this.currentPage(), Math.max(this.totalPages(), 1)),
  );
  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );
  readonly visibleProjects = computed(() => {
    const start = (this.displayedPage() - 1) * this.pageSize;
    return this.projects().slice(start, start + this.pageSize);
  });
  readonly firstDisplayedProject = computed(() =>
    this.projects().length === 0
      ? 0
      : (this.displayedPage() - 1) * this.pageSize + 1,
  );
  readonly lastDisplayedProject = computed(() =>
    Math.min(this.displayedPage() * this.pageSize, this.projects().length),
  );

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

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
