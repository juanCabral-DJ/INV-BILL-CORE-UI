
import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../categoria/services/categoryservices';
import { categorias } from '../../../categoria/interface/category';
import { ProductsCreated, } from '../../interface/products';
import { Productsservices } from '../../services/productsservices';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-products-create',
  imports: [ReactiveFormsModule],
  templateUrl: './productsCreate.html',
  styleUrl: "./productsCreate.css"
})
export class ProductsCreate implements OnInit {
  private servicesCategory = inject(CategoryService);
  private servicesProducts = inject(Productsservices);
  private fb = inject(FormBuilder);
  protected data = inject(DIALOG_DATA);
  categorias = signal<categorias[]>([]);
  categoria = signal("");

  constructor(public dialogRef: DialogRef) {
    this.GetCategory();
  }

  ngOnInit(): void {
    if (this.data.producto) {
      this.formProducts.patchValue({
        categoria_id: this.data.producto.categoria_id,
        nombre: this.data.producto.nombre,
        descripcion: this.data.producto.descripcion,
        precio_venta: this.data.producto.precio_venta,
        precio_compra: this.data.producto.precio_compra,
        is_active: this.data.producto.is_active
      })
    }
  }

  formProducts = this.fb.group({
    categoria_id: ["", [Validators.required]],
    nombre: ["", [Validators.required, Validators.minLength(3)]],
    descripcion: ["", [Validators.required, Validators.maxLength(99)]],
    precio_venta: [0, [Validators.required, Validators.min(0)]],
    precio_compra: [0, [Validators.required, Validators.min(0)]],
    is_active: [true]
  })

  isError = signal("");
  isSuccess = signal("");


  SaveProducts() {
    const products = this.formProducts.value as ProductsCreated;

    if (this.data.producto) {
      this.EditProducts(products, this.data.producto.id);
    } else {
      this.CreateProducts(products);
    }

  }

  CreateProducts(products: ProductsCreated) {
    this.servicesProducts.CreateProducts(products).subscribe({
      next: ((producto) => {
        this.isSuccess.set("El producto fue creado con exito");
        setTimeout(() => {
          this.isSuccess.set("");
          this.dialogRef.close(producto);
        }, 1800);
      }),
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudo crear el producto");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  EditProducts(products: ProductsCreated, id: string) {
    this.servicesProducts.Editproducts(products, id).subscribe({
      next: ((producto) => {
        console.log(producto)
        this.isSuccess.set("Producto actualizado con exito");
        setTimeout(() => {
          this.isSuccess.set("");
          this.dialogRef.close(producto);
        }, 1800);
      }),
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudo crear el producto");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    });
  }

  GetCategory() {
    return this.servicesCategory.GetCategory(0).subscribe({
      next: (categorias => {
        this.categorias.set(categorias);
        this.isError.set("");
      }),
      error: (err => {
        this.categorias.set([]);
        this.isError.set(err.error?.detail || "No se pudieron cargar las categorias");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }
}
