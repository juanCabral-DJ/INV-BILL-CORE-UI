import { Dialog } from '@angular/cdk/dialog';
import { Component, output } from '@angular/core';
import { ProductsCreate } from '../../pages/productsCreate/productsCreate';

@Component({
  selector: 'app-header-products',
  imports: [],
  templateUrl: './header-products.html',
  styleUrl: "./header-products.css"
})
export class HeaderProducts {
  actualizar = output<boolean>();
  constructor(public dialog: Dialog) { }

  Abrir() {
    const dialogRef = this.dialog.open(ProductsCreate, {
      disableClose: true,
      hasBackdrop: true,
      data: {
        titulo: "Nuevo",
        subtitulo: "Producto",
        tipo: "crear"
      }
    })

    dialogRef.closed.subscribe(resp => {
      if (resp) {
        this.actualizar.emit(true);
        console.log(this.actualizar.emit(true));
      }
    })
  }

}
