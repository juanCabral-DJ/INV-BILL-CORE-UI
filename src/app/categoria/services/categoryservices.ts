import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { category } from '../interface/category';
import { environment } from '../../../environments/environment';
import { catchError, map, throwError } from 'rxjs';
import { mapCategory } from '../mapper/mapCategory';
import { CategoryResponse } from '../interface/categoryresponse';

@Injectable({ providedIn: 'root' })
export class CategoryService {

  private http = inject(HttpClient);


  SaveCategory(categoria: category) {
    return this.http.post(`${environment.URL}/categorias`, categoria);
  }

  GetCategory(offset: number) {
    return this.http.get<CategoryResponse[]>(`${environment.URL}/categorias`, {
      params: {
        offset: offset || 0
      }
    })
      .pipe(
        map(data => mapCategory.MapToArrayCategory(data)),
        catchError(error => {
          return throwError(() => new Error(`No se ha encontrado categorias creadas`));
        })
      );
  }

  GetCategorybyId(id: string) {
    return this.http.get<CategoryResponse>(`${environment.URL}/categorias/${id}`)
      .pipe(
        map(data => mapCategory.MapToCategory(data)),
        catchError(error => {
          return throwError(() => new Error(error));
        })
      );
  }

  EditCategory(category: category, id?: string) {
    return this.http.put(`${environment.URL}/categorias/${id}`, category)
      .pipe(
        catchError(error => {
          return throwError(() => error);
        })
      );
  }

  DeleteCategory(id?: string) {
    return this.http.delete(`${environment.URL}/categorias/${id}`)
      .pipe(
        catchError(error => {
          return throwError(() => error);
        })
      )
  }
}
