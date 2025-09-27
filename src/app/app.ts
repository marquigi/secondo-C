import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Colors } from "./components/colors/colors";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Colors],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('secondo-C');
}
