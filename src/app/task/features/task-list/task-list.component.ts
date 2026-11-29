import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TableComponent } from '../ui/table/table.component';
import { TaskService } from '../../data-access/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterLink, TableComponent],
  templateUrl: './task-list.component.html',
  styles: ``,
  providers: [TaskService]
})
export default class TaskListComponent {
  private _taskService = inject(TaskService);

  idProject = input.required<string>();
  loading = this._taskService.loading;
  tasks = this._taskService.getTasks(this.idProject);

}
