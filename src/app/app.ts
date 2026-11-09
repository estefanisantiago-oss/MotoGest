import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Registromi } from './components/registromi/registromi';
import { Navbar } from './componentes/navbar/navbar';



@Component({
  imports: [RouterOutlet, Navbar],

  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MotoGest');
}