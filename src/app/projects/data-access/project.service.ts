import { inject, Injectable, Signal, signal } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData,
  CollectionReference,
  deleteDoc,
  doc,
  DocumentData,
  Firestore,
  getDoc,
  orderBy,
  query,
  Query,
  updateDoc,
  where,
} from '@angular/fire/firestore';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthStateService } from '../../shared/data-access/auth-state.service';
import { catchError, Observable, tap, throwError } from 'rxjs';

export interface Project {
  id: string;
  title: string;
  description: string;
  creationDate?: number;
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

  private _collectionRef?: CollectionReference<DocumentData>;

  loading = signal<boolean>(true);

  // Devuelve una señal nueva por consumidor: el listener queda ligado al
  // componente que la usa y se libera al destruirlo. La consulta se crea en
  // cada llamada para no quedarse con el uid de una sesión anterior.
  getProjects(): Signal<Project[]> {
    this.loading.set(true);

    return toSignal(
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
  }

  private get _collection(): CollectionReference<DocumentData> {
    return (this._collectionRef ??= collection(this._firestore, PATH));
  }

  private get _query(): Query<DocumentData> {
    return query(
      this._collection,
      where('userId', '==', this._authState.currentUser?.uid),
      orderBy('title', 'asc'),
    );
  }

  // Método para crear un nuevo proyecto en Firestore
  public create(projectNew: ProjectCreate) {
    // Agregar un nuevo documento a la colección de proyectos
    return addDoc(this._collection, {
      ...projectNew,
      userId: this._authState.currentUser?.uid,
      creationDate: Date.now(),
    });
  }

  // Método para actualizar un proyecto existente en Firestore
  public update(projectUpdate: Partial<Project>, id: string) {
    //Obtener la referencia al documento
    const docRef = doc(this._collection, id);
    return updateDoc(docRef, {
      ...projectUpdate,
      userId: this._authState.currentUser?.uid,
    });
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
