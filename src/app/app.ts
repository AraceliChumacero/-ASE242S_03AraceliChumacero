import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarjetaComponent } from "./tarjeta/tarjeta.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TarjetaComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nombre-de-tu-proyecto');
}
