import { inject, Injectable, signal } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData, deleteDoc, doc,
  Firestore, getDoc,
  orderBy, query, updateDoc,
  where,
} from '@angular/fire/firestore';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AuthStateService } from '../../shared/data-access/auth-state.service';
import { catchError, Observable, tap, throwError } from 'rxjs';

export interface Project {
  id: string;
  title: string;
  description: string;
}

// Omitir el campo 'id' al crear un nuevo proyecto
export type ProjectCreate = Omit<Project, 'id'>;

const PATH = 'projects';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private _firestore = inject(Firestore);

  private _authState = inject(AuthStateService);

  // Referencia a la colección de tareas en Firestore
  private _collection = collection(this._firestore, PATH);

  private _query = query(
    this._collection,
    where('userId', '==', this._authState.currentUser?.uid),
    orderBy('title', 'asc'),
  );

  loading = signal<boolean>(true);

  // Convierte un Observable en un Signal reactivo y inicializa con un array vacío
  // Actualiza la propiedad id con el idField
  getProjects = toSignal(
    (
      collectionData(this._query, { idField: 'id' }) as Observable<Project[]>
    ).pipe(
      tap(() => this.loading.set(false)),
      catchError((error) => {
        this.loading.set(false);
        return throwError(() => error);
      }),
    ),
    {
      initialValue: [],
    },
  );

  // Método para crear un nuevo proyecto en Firestore
  public create(projectNew: ProjectCreate) {
    // Agregar un nuevo documento a la colección de proyectos
   return addDoc(this._collection, {
      ...projectNew,
      userId: this._authState.currentUser?.uid,
      creationDate: Date.now()
    });
  }

  // Método para actualizar un proyecto existente en Firestore
  public update(projectUpdate: Partial<Project>, id: string) {
    //Obtener la referencia al documento
    const docRef = doc(this._collection, id);
    return updateDoc(docRef, {...projectUpdate, userId: this._authState.currentUser?.uid});
  }

  // Método para obtener un proyecto específico de Firestore
  public getProject(id: string) {
    //Obtener la referencia al documento
    const docRef = doc(this._collection, id);
    return getDoc(docRef);
  }

  // Método para eliminar un proyecto de Firestore
  public delete(id: string) {
    //Obtener la referencia al documento
    const docRef = doc(this._collection, id);
    return deleteDoc(docRef);
  }
}
