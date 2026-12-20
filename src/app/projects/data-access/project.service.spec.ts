import { TestBed } from '@angular/core/testing';
import { Firestore } from '@angular/fire/firestore';

import { AuthStateService } from '../../shared/data-access/auth-state.service';
import { ProjectService } from './project.service';

describe('ProjectService', () => {
  let service: ProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: Firestore, useValue: {} },
        {
          provide: AuthStateService,
          useValue: { currentUser: { uid: 'test-user' } },
        },
      ],
    });
    service = TestBed.inject(ProjectService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start in loading state', () => {
    expect(service.loading()).toBeTrue();
  });
});
