import { Component, inject, signal } from '@angular/core';
import { movementsServices } from '../../services/movementsServices';
import { Router, RouterLink } from '@angular/router';
import { MovementsCreated } from "../../interface/movements";
import { timestamp } from 'rxjs';
import { Productsservices } from '../../../products/services/productsservices';
import { products } from '../../../products/interface/products';

@Component({
  selector: 'app-movements-create',
  imports: [RouterLink],
  templateUrl: './MovementsCreate.html',
  styleUrl: "./MovementsCreate.css"
})
export class MovementsCreate {

  services = inject(movementsServices);
  productsservices = inject(Productsservices);
  router = inject(Router);
  productos = signal("");
  info = signal<products[]>([]);

  constructor() {
    this.GetProducts(0);
  }

  GetProducts(offset: number) {
    return this.productsservices.GetProducts(offset, 1000).subscribe({
      next: (productos => {
        this.info.set(productos);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail;
        this.isError.set(message);
      })
    });
  }

  isSuccess = signal("");
  isError = signal("");
  tipo_movimientos = signal("");
  cantidad = signal(0);
  motivo = signal("");
  usuario_responsable = signal("");
  referencia = signal("");
  products_id = signal("");
  fecha_movimiento = signal(new Date);

  SaveMovements() {
    const mov: MovementsCreated = {
      producto_id: this.products_id(),
      cantidad: this.cantidad(),
      fecha_movimiento: this.fecha_movimiento(),
      motivo: this.motivo(),
      usuario_responsable: this.usuario_responsable(),
      referencia: this.referencia(),
      tipo_movimiento: this.tipo_movimientos(),
      isActive: true
    }
    return this.services.saveMovements(mov).subscribe({
      next: () => {
        this.isSuccess.set("el movimiento se ha registrado correctamente");

        setTimeout(() => {
          this.isSuccess.set("");
          this.router.navigate(["/dashboard/movimientos"])
        }, 1800)
      },
      error: (err) => {
        this.isError.set(err.error?.detail || "Se produjo un error al registrar el movimiento");
      }
    })
  }
}
