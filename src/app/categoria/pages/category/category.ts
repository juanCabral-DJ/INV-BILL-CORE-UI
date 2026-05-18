import { Component, inject, signal } from '@angular/core';
import { category } from '../../interface/category';
import { CategoryService } from '../../services/categoryservices';
import { HeaderCategory } from '../../components/header-category/header-category';
import { CategoryCreate } from './categoryCreate/categoryCreate';
import { Dialog } from '@angular/cdk/dialog';

@Component({
  selector: 'app-list',
  imports: [HeaderCategory],
  templateUrl: './category.html',
  styleUrl: "./category.css"
})
export class Category {

  constructor(public dialog: Dialog) {
    this.GetCategory(0)
  }

  services = inject(CategoryService);
  isError = signal("");
  isSuccess = signal("");
  offset = signal(0);
  info = signal<category[]>([]);

  reload(event: boolean) {
    if (event) {
      this.GetCategory(0)
    }
  }

  CategoryPre() {
    if (this.offset() >= 15) {
      this.offset.update(off => off - 15);
      this.GetCategory(this.offset());
    }
  }
  CategoryNext() {
    if (this.offset() >= 0) {
      this.offset.update(off => off + 15);
      this.GetCategory(this.offset());
    }
  }

  GetCategory(offset: number) {
    this.services.GetCategory(offset).subscribe({
      next: (categorias: category[]) => {
        this.info.set(categorias);
      },
      error: (err => {
        const message = err.error?.detail || "No se pudieron cargar las categorias";
        this.isError.set(message);
      })
    })
  }

  Abrir(Category?: category) {
    const dialogRef = this.dialog.open(CategoryCreate, {
      disableClose: true,
      hasBackdrop: true,
      data: {
        titulo: "Editar",
        subtitulo: "Categoria",
        categoria: Category
      }
    })

    dialogRef.closed.subscribe(resp => {
      if (resp) {
        this.GetCategory(0);
      }
    })
  }

  DeleteCategory(id?: string) {
    this.services.DeleteCategory(id).subscribe({
      next: () => {
        this.isError.set("");
        this.isSuccess.set("Categoria eliminada con exito");
        this.GetCategory(0);
        setTimeout(() => {
          this.isSuccess.set("");

        }, 1800);
      },
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudo eliminar la categoria");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }
}
