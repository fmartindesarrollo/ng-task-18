import { Component, computed, inject, input, signal } from '@angular/core';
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

  readonly pageSize = 5;
  readonly currentPage = signal(1);
  readonly totalPages = computed(() =>
    Math.ceil(this.tasks().length / this.pageSize),
  );
  readonly displayedPage = computed(() =>
    Math.min(this.currentPage(), Math.max(this.totalPages(), 1)),
  );
  readonly pageNumbers = computed(() =>
    Array.from({ length: this.totalPages() }, (_, index) => index + 1),
  );
  readonly visibleTasks = computed(() => {
    const start = (this.displayedPage() - 1) * this.pageSize;
    return this.tasks().slice(start, start + this.pageSize);
  });
  readonly firstDisplayedTask = computed(() =>
    this.tasks().length === 0
      ? 0
      : (this.displayedPage() - 1) * this.pageSize + 1,
  );
  readonly lastDisplayedTask = computed(() =>
    Math.min(this.displayedPage() * this.pageSize, this.tasks().length),
  );

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  async onClickEliminar(idProject: string) {
    toast.warning('¿Estás seguro de que quieres eliminar esta Tarea?', {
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
