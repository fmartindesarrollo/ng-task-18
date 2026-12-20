import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { TaskService } from '../../data-access/task.service';
import TaskFormComponent from './task-form.component';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;

  const taskServiceMock = {
    getTask: jasmine
      .createSpy('getTask')
      .and.resolveTo({ exists: () => false }),
    create: jasmine.createSpy('create').and.resolveTo(undefined),
    update: jasmine.createSpy('update').and.resolveTo(undefined),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent],
      providers: [provideRouter([])],
    })
      .overrideComponent(TaskFormComponent, {
        remove: { providers: [TaskService] },
        add: { providers: [{ provide: TaskService, useValue: taskServiceMock }] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    fixture.componentRef.setInput('idProject', 'project-1');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
