import {
  Component,
  HostListener,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Task, TaskService } from '../../../data-access/task.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './table.component.html',
  styles: ``,
})
export class TableComponent {
  private _taskService = inject(TaskService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);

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

  private readonly _dateFormatter = new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
  });

  constructor() {
    // La página vive en la URL (?page=N) para conservarla al editar o crear.
    this._route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe((params) => {
        const page = Number(params.get('page'));
        this.currentPage.set(Number.isInteger(page) && page > 0 ? page : 1);
      });
  }

  formatDate(creationDate?: number): string {
    if (!creationDate) {
      return '—';
    }

    return this._dateFormatter.format(new Date(creationDate)).replace('.', '');
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) {
      return;
    }

    this.currentPage.set(page);

    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams: { page: page === 1 ? null : page },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  closeMenu(event: Event) {
    const element = event.currentTarget as HTMLElement | null;
    element?.closest('details')?.removeAttribute('open');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement | null;
    if (!target?.closest('details[open]')) {
      document
        .querySelectorAll('details[open]')
        .forEach((details) => details.removeAttribute('open'));
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    document
      .querySelectorAll('details[open]')
      .forEach((details) => details.removeAttribute('open'));
  }

  onClickEliminar(task: Task) {
    toast.warning(`¿Eliminar «${task.title}»? Esta acción no se puede deshacer.`, {
      duration: 10000,
      action: {
        label: 'Eliminar',
        onClick: () => void this.deleteTask(task),
      },
      cancel: {
        label: 'Cancelar',
      },
    });
  }

  private async deleteTask(task: Task) {
    try {
      await this._taskService.delete(this.projectId(), task.id);
      toast.success('Tarea eliminada correctamente');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar la tarea');
    }
  }
}
