import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, map, throwError } from 'rxjs';
import { conteo, ProductsCreated, ProductsEdited, ProductsResponse } from '../interface/products';
import { mapperproducts } from '../mapper/productsmapper';

@Injectable({
  providedIn: 'root'
})
export class Productsservices {

  private http = inject(HttpClient);

  GetProducts(offset: number, limit?: number) {
    return this.http.get<ProductsResponse[]>(`${environment.URL}/productos`, {
      params: {
        offset: offset || 0,
        limit: limit || 15,
      }
    })
      .pipe(
        map(products => mapperproducts.MapToProductsArray(products)),
        catchError(error => {
          return throwError(() => new Error(`No se ha encontrado peoductos creados`));
        })
      );
  }
  //Refactorizar en un solo endpoint
  GetProductsStockLow() {
    return this.http.get<conteo>(`${environment.URL}/productos/stock-bajo/conteo`)
      .pipe(
        map(conteo => mapperproducts.MaptoConteo(conteo)),
        catchError(error => {
          return throwError(() => new Error(`error`));
        })
      );
  }

  GetProductsTotalInventario() {
    return this.http.get<conteo>(`${environment.URL}/productos/precio-compra/suma`)
      .pipe(
        map(conteo => mapperproducts.MaptoConteo(conteo)),
        catchError(error => {
          return throwError(() => new Error(`error`));
        })
      );
  }
  GetProductsActives() {
    return this.http.get<conteo>(`${environment.URL}/productos/activos/conteo`)
      .pipe(
        map(conteo => mapperproducts.MaptoConteo(conteo)),
        catchError(error => {
          return throwError(() => new Error(`error`));
        })
      );
  }

  GetProductbyId(producto_id: string) {
    return this.http.get<ProductsResponse>(`${environment.URL}/productos/${producto_id}`)
      .pipe(
        map(products => mapperproducts.MaptoProduct(products)),
        catchError(error => {
          return throwError(() => new Error(`El producto no existe`));
        })
      );
  }

  CreateProducts(products: ProductsCreated) {
    return this.http.post(`${environment.URL}/productos/`, products)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(`Error al crear producto`));
        })
      );
  }

  Editproducts(products: ProductsCreated, query: string) {
    return this.http.put(`${environment.URL}/productos/${query}`, products)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(`Error al crear producto`));
        })
      );
  }

  DeleteProduct(producto_id: string) {
    return this.http.delete<ProductsResponse>(`${environment.URL}/productos/${producto_id}`)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(`El producto no existe`));
        })
      );
  }
}
