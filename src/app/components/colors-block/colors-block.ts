import { Component, Input, output } from '@angular/core';
import { Color } from '../../models/color';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-colors-block',
  imports: [CommonModule],
  templateUrl: './colors-block.html',
  styleUrl: './colors-block.css'
})
export class ColorsBlock {
  @Input()
  color?: Color;

  // Evento che emette una stringa (hex del colore) al genitore
  onColorSelected = output<string>(); // Ho intenzione di allegare la proprietà hex (stringa)

  // Funzione chiamata quando si clicca il colore
  coloreCliccato() {
    // Invia il valore hex del colore al componente padre
    this.onColorSelected.emit(this.color!.hex);
  }
}
