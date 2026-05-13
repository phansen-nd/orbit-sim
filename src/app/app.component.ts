import { Component } from '@angular/core';
import { OrbitComponent } from './orbit/orbit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [OrbitComponent],
  template: '<app-orbit></app-orbit>',
  styles: [`
    :host {
      display: block;
      width: 100vw;
      height: 100vh;
    }
  `]
})
export class AppComponent {}
