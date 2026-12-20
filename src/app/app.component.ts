import { Component, OnDestroy, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSonnerToaster } from 'ngx-sonner';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgxSonnerToaster],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  // Título de la aplicación
  title = 'ng-task-18';

  // En móvil los avisos aparecen abajo, al alcance del pulgar.
  private readonly _mobileQuery = window.matchMedia('(max-width: 639px)');
  private readonly _isMobile = signal(false);
  readonly toasterPosition = computed<'top-right' | 'bottom-center'>(() =>
    this._isMobile() ? 'bottom-center' : 'top-right',
  );
  readonly toasterOffset = computed(() => (this._isMobile() ? 16 : 24));

  private readonly _onMediaChange = (event: MediaQueryListEvent) => {
    this._isMobile.set(event.matches);
  };

  constructor() {
    this._isMobile.set(this._mobileQuery.matches);
    this._mobileQuery.addEventListener('change', this._onMediaChange);
  }

  ngOnDestroy() {
    this._mobileQuery.removeEventListener('change', this._onMediaChange);
  }
}
