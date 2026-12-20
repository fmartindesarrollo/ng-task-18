import { Component, inject } from '@angular/core';
import { ProjectService } from '../../data-access/project.service';
import { RouterLink } from '@angular/router';
import { TableComponent } from '../ui/table/table.component';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [RouterLink, TableComponent],
  templateUrl: './project-list.component.html',
})

export default class ProjectListComponent {
  private _projectService = inject(ProjectService);

  loading = this._projectService.loading;
  projects = this._projectService.getProjects();

}
