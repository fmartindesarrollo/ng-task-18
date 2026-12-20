import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a routerLink="/" class="inline-flex items-center gap-2 text-tinta">
      <img
        src="icon-192.png"
        alt=""
        class="h-7 w-7 shrink-0 rounded-sm"
      />
      <span class="font-serif text-lg leading-none tracking-tight">
        Gestor de tareas
      </span>
    </a>
  `,
})
export class BrandComponent {}
