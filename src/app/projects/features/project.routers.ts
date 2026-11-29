import {Routes} from "@angular/router"

export default [
  {
    path: '',
    loadComponent: () => import('./project-list/project-list.component')
  },
  {
    path: 'new',
    loadComponent: () => import('./project-form/project-form.component')
  },
  {
    path: 'edit/:idProject',
    loadComponent: () => import('./project-form/project-form.component')
  },
  {
    path: ':idProject/tasks',
    loadChildren: () => import('../../task/features/task.routers')
  }
] as Routes
