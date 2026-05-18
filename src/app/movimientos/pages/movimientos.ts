import { Component, inject, signal } from '@angular/core';
import { movementsServices } from '../services/movementsServices';
import { Movements } from '../interface/movements';
import { HeaderMovements } from "../components/header-movements/header-movements";
import { StatMovements } from "../components/stat-movements/stat-movements";
import { Dialog } from '@angular/cdk/dialog';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-movimientos',
  imports: [HeaderMovements, StatMovements, DatePipe],
  templateUrl: './movimientos.html',
  styleUrl: "./movimientos.css"
})
export class Movimientos {

  services = inject(movementsServices);

  constructor(public dialog: Dialog) {
    this.GetMovements(this.offset())
  }

  info = signal<Movements[]>([]);
  isError = signal("");
  isSuccess = signal("");
  offset = signal(0);

  reload(event: boolean) {
    if (event) {
      this.GetMovements(0);
    }
  }


  MovementsPre() {
    if (this.offset() >= 15) {
      this.offset.update(off => off - 15);
      this.GetMovements(this.offset());
    }
  }
  MovementsNext() {
    if (this.offset() >= 0) {
      this.offset.update(off => off + 15);
      this.GetMovements(this.offset());
    }
  }


  GetMovements(offset: number) {
    this.services.GetMovements(offset).subscribe({
      next: (Movimientos) => {
        this.info.set(Movimientos);
        this.isError.set("");
      },
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudieron cargar los movimientos");
      })
    })
  }

}
