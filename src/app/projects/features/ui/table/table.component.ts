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
import { Project, ProjectService } from '../../../data-access/project.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './table.component.html',
})
export class TableComponent {
  private _projectService = inject(ProjectService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);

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

  onClickEliminar(project: Project) {
    toast.warning(
      `¿Eliminar «${project.title}»? Sus tareas dejarán de ser accesibles.`,
      {
        duration: 10000,
        action: {
          label: 'Eliminar',
          onClick: () => void this.eliminarProyecto(project),
        },
        cancel: {
          label: 'Cancelar',
        },
      },
    );
  }

  private async eliminarProyecto(project: Project) {
    try {
      await this._projectService.delete(project.id);
      toast.success('Proyecto eliminado correctamente');
    } catch (error) {
      console.error(error);
      toast.error('No se pudo eliminar el proyecto');
    }
  }
}
