import { Component, effect, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop'; import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { of, timeout } from 'rxjs';
import { CategoryService } from '../../../services/categoryservices';

@Component({
  selector: 'app-category-edit',
  imports: [RouterLink],
  templateUrl: './categoryEdit.html',
  styleUrl: "./categoryEdit.css"
})
export class CategoryEdit {

  constructor() {
    effect(() => {
      const categoryedit = this.editCategory.value();

      if (categoryedit) {
        this.nombre.set(categoryedit.nombre || '');
        this.descripcion.set(categoryedit.descripcion || '');
      }
    });
  }

  query = inject(ActivatedRoute).snapshot.params["id"];
  router = inject(Router);
  services = inject(CategoryService);
  nombre = signal("");
  descripcion = signal("");
  isError = signal("");
  isSuccess = signal("");

  editCategory = rxResource({
    params: () => ({ query: this.query }),
    stream: ({ params }) => {
      const query = params.query.trim();
      if (!query) {
        return of(null);
      }

      return this.services.GetCategorybyId(query);
    }
  });

  EditCategory() {
    const categoria = {
      nombre: this.nombre(),
      descripcion: this.descripcion()
    }
    this.services.EditCategory(categoria, this.query).subscribe({
      next: (() => {
        this.nombre.set("");
        this.descripcion.set("");
        this.isSuccess.set("Categoria editada con exito");
        this.isError.set("");

        setTimeout(() => {
          this.isSuccess.set("");
          this.router.navigate(["/dashboard/category"]);
        }, 1800);
      }),
      error: (err => {
        const message = err.error?.detail || "ha ocurrido un error";
        this.isError.set(message);

        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }

}
