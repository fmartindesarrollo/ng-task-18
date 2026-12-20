import { Component, effect, inject, input, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TableComponent } from '../ui/table/table.component';
import { TaskService } from '../../data-access/task.service';
import {
  Project,
  ProjectService,
} from '../../../projects/data-access/project.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, TableComponent],
  templateUrl: './task-list.component.html',
  styles: ``,
  providers: [TaskService],
})
export default class TaskListComponent {
  private _taskService = inject(TaskService);
  private _projectService = inject(ProjectService);
  private _route = inject(ActivatedRoute);

  idProject = input.required<string>();
  // Página de proyectos desde la que se abrió esta lista, para el enlace de vuelta.
  readonly projectsPage = this._route.snapshot.queryParamMap.get('projectsPage');
  project = signal<Project | null>(null);
  loading = this._taskService.loading;
  tasks = this._taskService.getTasks(this.idProject);

  constructor() {
    effect(() => {
      const projectId = this.idProject();
      if (projectId) {
        void this.loadProject(projectId);
      }
    });
  }

  private async loadProject(projectId: string) {
    try {
      const snapshot = await this._projectService.getProject(projectId);

      if (projectId !== this.idProject() || !snapshot.exists()) {
        return;
      }

      this.project.set({ ...(snapshot.data() as Project), id: projectId });
    } catch (error) {
      console.error('Error al cargar el proyecto:', error);
    }
  }
}
