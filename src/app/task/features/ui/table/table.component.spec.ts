import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  Router,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { BehaviorSubject } from 'rxjs';

import { TaskService } from '../../../data-access/task.service';
import { TableComponent } from './table.component';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  const queryParams = new BehaviorSubject(convertToParamMap({ page: '2' }));
  const activatedRouteMock = {
    snapshot: { queryParamMap: convertToParamMap({ page: '2' }) },
    queryParamMap: queryParams.asObservable(),
  };

  const taskServiceMock = {
    delete: jasmine.createSpy('delete').and.resolveTo(undefined),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: TaskService, useValue: taskServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    fixture.componentRef.setInput(
      'tasks',
      Array.from({ length: 12 }, (_, index) => ({
        id: String(index + 1),
        title: `Tarea ${index + 1}`,
        completed: index % 2 === 0,
      })),
    );
    fixture.componentRef.setInput('projectId', 'project-1');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should restore the page from the URL', () => {
    expect(component.displayedPage()).toBe(2);
  });

  it('should update the URL when changing page', () => {
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);

    component.goToPage(1);

    expect(router.navigate).toHaveBeenCalledWith(
      [],
      jasmine.objectContaining({
        queryParams: { page: null },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      }),
    );
  });
});
