import { Productsservices } from '../services/productsservices';
import { conteo, products } from './../interface/products';
import { Component, effect, inject, signal } from '@angular/core';
import { HeaderProducts } from "../components/header-products/header-products";
import { StatProducts } from "../components/stat-products/stat-products";
import { Dialog } from '@angular/cdk/dialog';
import { ProductsCreate } from './productsCreate/productsCreate';

@Component({
  selector: 'app-products',
  imports: [HeaderProducts, StatProducts],
  templateUrl: './products.html',
  styleUrl: "./products.css"
})
export class Products {

  services = inject(Productsservices);

  constructor(public dialog: Dialog) {
    effect(() => {
      this.GetTotalActive();
      this.GetTotalInventario();
      this.GetTotalLow();
      this.GetProducts(0);
    })

  }

  info = signal<products[]>([]);
  total_inventario = signal<conteo>({ total: 0 });
  total_active = signal<conteo>({ total: 0 });
  total_low = signal<conteo>({ total: 0 });
  isError = signal("");
  isSuccess = signal("");
  offset = signal(0);


  reload(event: boolean) {
    if (event) {
      this.GetProducts(0)
    }
  }


  Abrir(producto?: products) {
    const dialogRef = this.dialog.open(ProductsCreate, {
      disableClose: true,
      hasBackdrop: true,
      data: {
        titulo: "Editar",
        subtitulo: "Producto",
        producto: producto
      }
    })

    dialogRef.closed.subscribe(resp => {
      if (resp) {
        this.GetProducts(0);
      }
    })
  }



  ProductsPre() {
    if (this.offset() >= 15) {
      this.offset.update(off => off - 15);
      this.GetProducts(this.offset());
    }
  }
  ProductsNext() {
    if (this.offset() >= 0) {
      this.offset.update(off => off + 15);
      this.GetProducts(this.offset());
    }
  }

  GetProducts(offset: number) {
    return this.services.GetProducts(offset).subscribe({
      next: (productos => {
        this.info.set(productos);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail || "No se pudieron cargar los productos";
        this.isError.set(message);
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  //refactorizar en un solo endpoint
  GetTotalLow() {
    return this.services.GetProductsStockLow().subscribe({
      next: (total => {
        this.total_low.set(total);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail || "No se pudo cargar el conteo de productos con bajo stock";
        this.isError.set(message);
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  GetTotalInventario() {
    return this.services.GetProductsTotalInventario().subscribe({
      next: (total => {
        this.total_inventario.set(total);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail || "No se pudo cargar el total del inventario";
        this.isError.set(message);
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  GetTotalActive() {
    return this.services.GetProductsActives().subscribe({
      next: (total => {
        this.total_active.set(total);
        this.isError.set("");
      }),
      error: (err => {
        const message = err.error?.detail || "No se pudo cargar el total de productos activos";
        this.isError.set(message);
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  DeleteProducts(query: string) {
    return this.services.DeleteProduct(query).subscribe({
      next: (() => {
        this.isError.set("");
        this.isSuccess.set("producto borrado con exito");
        this.GetProducts(0);

        setTimeout(() => {
          this.isSuccess.set("");
        }, 1800);
      }),
      error: ((err) => {
        this.isError.set(err.error?.detail || "No se pudo eliminar el producto");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }

}
