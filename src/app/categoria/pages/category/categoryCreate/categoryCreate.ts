import { Component, inject, OnInit, signal } from '@angular/core';
import { category } from '../../../interface/category';
import { CategoryService } from '../../../services/categoryservices';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
@Component({
  selector: 'app-category',
  imports: [ReactiveFormsModule],
  templateUrl: './categoryCreate.html',
  styleUrl: "./categoryCreate.css"
})
export class CategoryCreate implements OnInit {

  constructor(public dialogRef: DialogRef) { }
  data = inject(DIALOG_DATA);

  router = inject(Router);
  services = inject(CategoryService);
  fb = inject(FormBuilder);
  isError = signal("");
  isSuccess = signal("");

  formCategory = this.fb.group({
    nombre: ["", [Validators.required, Validators.minLength(3)]],
    descripcion: ["", [Validators.required, Validators.maxLength(99)]],
    is_active: [true]
  })

  ngOnInit() {
    if (this.data?.categoria) {
      this.formCategory.patchValue({
        nombre: this.data.categoria.nombre,
        descripcion: this.data.categoria.descripcion,
        is_active: this.data.categoria.is_active ?? true
      });
    }
  }


  SaveCategory() {
    if (!this.formCategory.valid) {
      this.formCategory.markAllAsTouched();
    }

    const categoria: category = this.formCategory.value as category;
    console.log(categoria);

    if (this.data.categoria) {
      this.EditarCategoria(categoria, this.data.categoria.id);
    } else {
      this.CrearCategoria(categoria);
    }
  }


  private CrearCategoria(categoria: category) {
    this.services.SaveCategory(categoria).subscribe({
      next: (categoria => {
        this.formCategory.reset();
        this.isSuccess.set("Se ha creado una categoria con exito");
        this.isError.set("");

        setTimeout(() => {
          this.isSuccess.set("");
          this.dialogRef.close(categoria)
        }, 1000);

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

  private EditarCategoria(categoria: category, id: string) {
    this.services.EditCategory(categoria, id).subscribe({
      next: ((categoria) => {
        this.isSuccess.set("Categoria editada con exito");
        this.isError.set("");

        setTimeout(() => {
          this.isSuccess.set("");
          this.dialogRef.close(categoria)
        }, 1000);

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
