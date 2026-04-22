import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServiceReportes {

  private http = inject(HttpClient);


  GetInventarioReport() {
    return this.http.get(`${environment.URL}/reportes/inventario/excel`, {
      responseType: "blob"
    })
      .pipe(
        catchError((err => {
          return throwError(() => new Error(err?.detail));
        }))
      );
  }
  GetVentasReport() {
    return this.http.get(`${environment.URL}/reportes/ventas/excel`, {
      responseType: "blob"
    })
      .pipe(
        catchError((err => {
          return throwError(() => new Error(err?.detail));
        }))
      );
  }
  GetMovimientosReport() {
    return this.http.get(`${environment.URL}/reportes/movimientos/excel`, {
      responseType: "blob"
    })
      .pipe(
        catchError((err => {
          return throwError(() => new Error(err?.detail));
        }))
      );
  }
}
