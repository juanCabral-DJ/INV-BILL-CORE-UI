import { Component, output } from '@angular/core';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { CategoryCreate } from '../../pages/category/categoryCreate/categoryCreate';

@Component({
  selector: 'app-header-category',
  imports: [],
  templateUrl: './header-category.html',
  styleUrl: "./header-category.css"
})
export class HeaderCategory {
  actualizar = output<boolean>();
  constructor(public dialog: Dialog) { }

  Abrir() {
    const dialogRef = this.dialog.open(CategoryCreate, {
      disableClose: true,
      hasBackdrop: true,
      data: {
        titulo: "Nueva",
        subtitulo: "Categoria",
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
