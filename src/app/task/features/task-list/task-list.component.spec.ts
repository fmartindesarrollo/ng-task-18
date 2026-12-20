import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { ProjectService } from '../../../projects/data-access/project.service';
import { TaskService } from '../../data-access/task.service';
import TaskListComponent from './task-list.component';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;

  const activatedRouteMock = {
    snapshot: {
      queryParamMap: convertToParamMap({ projectsPage: '2' }),
    },
    queryParamMap: of(convertToParamMap({ projectsPage: '2' })),
  };

  const taskServiceMock = {
    loading: signal(false),
    getTasks: () => signal([]),
    delete: jasmine.createSpy('delete').and.resolveTo(undefined),
  };

  const projectServiceMock = {
    getProject: jasmine
      .createSpy('getProject')
      .and.resolveTo({ exists: () => false }),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskListComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: ProjectService, useValue: projectServiceMock },
      ],
    })
      .overrideComponent(TaskListComponent, {
        remove: { providers: [TaskService] },
        add: { providers: [{ provide: TaskService, useValue: taskServiceMock }] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    fixture.componentRef.setInput('idProject', 'project-1');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
