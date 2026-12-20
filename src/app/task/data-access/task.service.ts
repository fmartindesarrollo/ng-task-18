import { Injectable, Signal, inject, signal } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData,
  Firestore,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from '@angular/fire/firestore';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, Observable, switchMap, tap, throwError } from 'rxjs';
import { AuthStateService } from '../../shared/data-access/auth-state.service';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  creationDate?: number;
}

// Omitir el campo 'id' al crear una nueva tarea
export type TaskCreate = Omit<Task, 'id'>;

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private _firestore = inject(Firestore);

  private _authState = inject(AuthStateService);

  loading = signal<boolean>(true);

  getTasks(projectId: Signal<string>) {
    return toSignal(
      toObservable(projectId).pipe(
        tap(() => this.loading.set(true)),
        switchMap((id) =>
          (
            collectionData(
              query(
                this._tasksCollection(id),
                where('userId', '==', this._authState.currentUser?.uid),
                orderBy('completed', 'asc'),
                orderBy('creationDate', 'asc'),
              ),
              { idField: 'id' },
            ) as Observable<Task[]>
          ).pipe(
            tap(() => this.loading.set(false)),
            catchError((error) => {
              this.loading.set(false);
              return throwError(() => error);
            }),
          ),
        ),
      ),
      { initialValue: [] },
    );
  }

  public getTask(projectId: string, id: string) {
    //Obtener la referencia al documento
    const docRef = doc(this._tasksCollection(projectId), id);
    return getDoc(docRef);
  }

  // Método para crear una nueva tarea en Firestore
  public create(projectId: string, taskNew: TaskCreate) {
    // Agregar un nuevo documento a la colección de tareas
    return addDoc(this._tasksCollection(projectId), {
      ...taskNew,
      userId: this._authState.currentUser?.uid,
      creationDate: Date.now()
    });
  }

  // Método para actualizar una tarea existente en Firestore
  public update(
    projectId: string,
    task: TaskCreate,
    id: string,
  ): Promise<void> {
    //Obtener la referencia al documento
    const docRef = doc(this._tasksCollection(projectId), id);
    return updateDoc(docRef, {
      ...task,
      userId: this._authState.currentUser?.uid,
    });
  }

  public delete(projectId: string, id: string): Promise<void> {
    const docRef = doc(this._tasksCollection(projectId), id);
    return deleteDoc(docRef);
  }

  private _tasksCollection(projectId: string) {
    return collection(this._firestore, 'projects', projectId, 'tasks');
  }
}
