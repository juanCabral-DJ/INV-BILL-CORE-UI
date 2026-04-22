import { Component, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { of } from 'rxjs';
import { Productsservices } from '../../services/productsservices';
import { ProductsEdited } from '../../interface/products';

@Component({
  selector: 'app-products-edit',
  imports: [RouterLink],
  templateUrl: './ProductsEdit.html',
  styleUrl: "./productsEdit.css",
})
export class ProductsEdit {
  query = inject(ActivatedRoute).snapshot.params["id"];
  router = inject(Router);
  services = inject(Productsservices);

  constructor() {
    effect(() => {
      const producto = this.editProduct.value();

      if (producto) {
        this.nombre.set(producto.nombre || '');
        this.descripcion.set(producto.descripcion || '');
        this.precio_venta.set(producto.precio_venta || 0);
        this.precio_compra.set(producto.precio_compra || 0);
      }
    });
  }

  editProduct = rxResource({
    params: () => ({ query: this.query }),
    stream: ({ params }) => {
      const query = params.query.trim();
      if (!query) {
        return of(null);
      }

      return this.services.GetProductbyId(query);
    }
  });

  nombre = signal("");
  descripcion = signal("");
  precio_venta = signal(0);
  precio_compra = signal(0);
  isError = signal("");
  isSuccess = signal("");


  EditarProducts() {
    const editproducto: ProductsEdited = {
      nombre: this.nombre(),
      descripcion: this.descripcion(),
      precio_compra: this.precio_compra(),
      precio_venta: this.precio_venta()
    }

    this.services.Editproducts(editproducto, this.query).subscribe({
      next: ((producto) => {
        console.log(producto);
        this.isSuccess.set("Producto actualizado con exito");
        setTimeout(() => {
          this.isSuccess.set("");
          this.router.navigate(['dashboard/products'])
        }, 1800);
      }),
      error: (err => {
        const message = err.error?.detail || "complete todos los campos";
        this.isError.set(message);
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }
}
