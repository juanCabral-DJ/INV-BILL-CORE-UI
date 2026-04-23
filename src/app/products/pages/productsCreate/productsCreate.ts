import { products } from './../../interface/products';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { CategoryService } from '../../../categoria/services/categoryservices';
import { categorias } from '../../../categoria/interface/category';
import { ProductsCreated } from '../../interface/products';
import { Productsservices } from '../../services/productsservices';

@Component({
  selector: 'app-products-create',
  imports: [RouterLink],
  templateUrl: './productsCreate.html',
  styleUrl: "./productsCreate.css"
})
export class ProductsCreate {
  private servicesCategory = inject(CategoryService);
  private servicesProducts = inject(Productsservices);
  private router = inject(Router);
  categorias = signal<categorias[]>([]);
  categoria = signal("");
  nombre = signal("");
  descripcion = signal("");
  precio_venta = signal(0);
  precio_compra = signal(0);
  isError = signal("");
  isSuccess = signal("");
  constructor() {
    this.GetCategory();
  }

  CreateProducts() {
    const products: ProductsCreated = {
      categoria_id: this.categoria(),
      nombre: this.nombre(),
      descripcion: this.descripcion(),
      precio_venta: this.precio_venta(),
      precio_compra: this.precio_compra()
    }

    this.servicesProducts.CreateProducts(products).subscribe({
      next: (() => {
        this.isSuccess.set("El producto fue creado con exito");
        setTimeout(() => {
          this.isSuccess.set("");
          this.router.navigate(["dashboard/products"])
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
