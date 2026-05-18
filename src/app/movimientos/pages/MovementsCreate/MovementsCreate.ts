import { Component, inject, signal } from '@angular/core';
import { movementsServices } from '../../services/movementsServices';
import { MovementsCreated } from "../../interface/movements";
import { Productsservices } from '../../../products/services/productsservices';
import { products } from '../../../products/interface/products';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-movements-create',
  imports: [ReactiveFormsModule],
  templateUrl: './MovementsCreate.html',
  styleUrl: "./MovementsCreate.css"
})
export class MovementsCreate {

  services = inject(movementsServices);
  productsservices = inject(Productsservices);
  fb = inject(FormBuilder);
  productos = signal("");
  info = signal<products[]>([]);
  isSuccess = signal("");
  isError = signal("");
  responsable = ["Hilary", "Lisbeth", "Elizabeth"];
  referencias = ["CP-0001", "VT-0001"];

  constructor(public dialogRef: DialogRef) {
    this.GetProducts(0);
  }

  GetProducts(offset: number) {
    return this.productsservices.GetProducts(offset, 1000).subscribe({
      next: (productos => {
        this.info.set(productos);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail || "No se pudieron cargar los productos";
        this.isError.set(message);
      })
    });
  }

  formMov = this.fb.group({
    producto_id: ["", [Validators.required]],
    tipo_movimiento: ["", [Validators.required]],
    cantidad: [1, [Validators.min(1), Validators.required]],
    motivo: ["", [Validators.required, Validators.maxLength(99)]],
    usuario_responsable: ["", [Validators.required]],
    referencia: ["", [Validators.required]],
    is_active: [true]
  })


  SaveMovements() {
    const mov = this.formMov.value as MovementsCreated;
    console.log(mov);
    return this.services.saveMovements(mov).subscribe({
      next: (mov) => {
        this.isSuccess.set("el movimiento se ha registrado correctamente");
        setTimeout(() => {
          this.isSuccess.set("");
          this.dialogRef.close(mov);
        }, 1800)
      },
      error: (err) => {
        this.isError.set(err.error?.detail || "Se produjo un error al registrar el movimiento");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      }
    })
  }
}
