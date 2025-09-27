import { Component } from '@angular/core';
import { Color } from '../../models/color';
import { COLORS } from '../../colors-data';
import { ColorsBlock } from "../colors-block/colors-block";

@Component({
  selector: 'app-colors',
  imports: [ColorsBlock],
  templateUrl: './colors.html',
  styleUrl: './colors.css'
})
export class Colors {
  colors: Color[] = COLORS;

  rendiColoreAttivo(hex: string) {
    // Questa funzione riceve il colore selezionato dal componente figlio
    // 'hex' rappresenta il codice esadecimale del colore scelto
    // Qui dentro puoi scrivere la logica per attivare il colore (es. salvarlo, evidenziarlo, ecc.)

    // Cerca nell'array 'colors' l'oggetto con lo stesso codice esadecimale (hex) ricevuto
    const c = this.colors.find(x => x.hex == hex);

    if (c) {
      // Se il colore esiste, inverte il suo stato (attivo/disattivo)
      c.active = !c.active;
    }
  }
}
