import { Component, inject, output, signal } from '@angular/core';
import { category } from '../../../interface/category';
import { CategoryService } from '../../../services/categoryservices';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-category',
  imports: [RouterLink],
  templateUrl: './categoryCreate.html',
  styleUrl: "./categoryCreate.css"
})
export class CategoryCreate {

  router = inject(Router);
  services = inject(CategoryService);
  name = signal("");
  descripcion = signal("");
  isError = signal("");
  isSuccess = signal("");

  headers = ["nombre", "descripcion"];

  SaveCategory() {
    const categoria: category = {
      nombre: this.name(),
      descripcion: this.descripcion()
    }

    this.services.SaveCategory(categoria).subscribe({
      next: (categoria => {
        console.log(categoria);
        this.name.update(value => "");
        this.descripcion.update(value => "");
        this.isSuccess.set("Se ha creado una categoria con exito");
        this.isError.set("");

        setTimeout(() => {
          this.isSuccess.set("");
          this.router.navigate(["dashboard/category"])
        }, 1800);

      }),
      error: ((err) => {
        const message = err.error?.detail || "ha ocurrido un error";
        this.isError.set(message);

        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }


}
