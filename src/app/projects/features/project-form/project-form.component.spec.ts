import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectService } from '../../data-access/project.service';
import ProjectFormComponent from './project-form.component';

describe('ProjectFormComponent', () => {
  let component: ProjectFormComponent;
  let fixture: ComponentFixture<ProjectFormComponent>;

  const projectServiceMock = {
    getProject: jasmine
      .createSpy('getProject')
      .and.resolveTo({ exists: () => false }),
    create: jasmine.createSpy('create').and.resolveTo(undefined),
    update: jasmine.createSpy('update').and.resolveTo(undefined),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectFormComponent],
      providers: [provideRouter([])],
    })
      .overrideComponent(ProjectFormComponent, {
        remove: { providers: [ProjectService] },
        add: { providers: [{ provide: ProjectService, useValue: projectServiceMock }] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ProjectFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
