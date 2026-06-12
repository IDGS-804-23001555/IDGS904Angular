import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('IDGS904Angular');
  saludo = 'Hola Mundo';

  pelicula = {
    titulo: 'Spider_Man',
    fechaLanzamiento: new Date(),
  };

  duplicaNumero(valor: number): number {
    return valor * 2;
  }
}
