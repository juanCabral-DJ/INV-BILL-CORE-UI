import { Component, inject, signal } from '@angular/core';
import { movementsServices } from '../../services/movementsServices';
import { MovementsCounts } from '../../interface/movements';

@Component({
  selector: 'app-stat-movements',
  imports: [],
  templateUrl: './stat-movements.html',
  styleUrl: "./stat-movements.css"
})
export class StatMovements {

  services = inject(movementsServices);
  counts = signal<MovementsCounts>({ inventory_inflow: 0, inventory_outflow: 0, total_movements: 0 });
  isError = signal("");

  constructor() {
    this.GetCountsMovements()
  }

  GetCountsMovements() {
    this.services.GetCountsMovements().subscribe({
      next: (count) => {
        this.counts.set(count);
        this.isError.set("");
      },
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudieron cargar las estadisticas de movimientos");
      })
    })
  }
}
