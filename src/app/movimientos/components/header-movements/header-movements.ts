import { Dialog } from '@angular/cdk/dialog';
import { Component, output } from '@angular/core';
import { Movements } from '../../interface/movements';
import { MovementsCreate } from '../../pages/MovementsCreate/MovementsCreate';

@Component({
  selector: 'app-header-movements',
  imports: [],
  templateUrl: './header-movements.html',
  styleUrl: "./header-movements.css"
})
export class HeaderMovements {
  actualizar = output<boolean>();
  constructor(public dialog: Dialog) { }

  Abrir(mov?: Movements) {
    const dialogRef = this.dialog.open(MovementsCreate, {
      disableClose: true,
      hasBackdrop: true,
      data: {
        titulo: "Crear",
        subtitulo: "Movimientos",
      }
    });

    dialogRef.closed.subscribe(resp => {
      if (resp) {
        this.actualizar.emit(true);
        console.log(this.actualizar.emit(true));
      }
    });
  }
}
