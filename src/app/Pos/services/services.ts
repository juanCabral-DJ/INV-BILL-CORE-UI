import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { deleteFactura, FacturaCreate, FacturaResponse } from '../interface/factura';
import { environment } from '../../../environments/environment';
import { catchError, map, throwError } from 'rxjs';
import { mapperfacturas } from '../mapper/mapperfactura';

@Injectable({ providedIn: 'root' })
export class ServiceFactura {

  private http = inject(HttpClient);

  GetFactura(offset?: number) {
    return this.http.get<FacturaResponse[]>(`${environment.URL}/facturas`,
      {
        params: {
          offset: offset || 0
        }
      }
    )
      .pipe(
        map(facturas => mapperfacturas.MapToFacturaArray(facturas)),
        catchError((err) => {
          return throwError(() => new Error(err?.detail));
        })
      )
  }

  SaveFactura(factura: FacturaCreate) {
    return this.http.post<FacturaResponse>(`${environment.URL}/facturas`, factura)
      .pipe(
        map(factura => mapperfacturas.MapToFactura(factura)),
        catchError(err => {
          return throwError(() => new Error(err?.detail));
        })
      )
  }

  ImprimirFact(id: string) {
    return this.http.get(`${environment.URL}/facturas/${id}/ticket`, {
      responseType: "blob"
    })
      .pipe(
        catchError(err => {
          return throwError(() => new Error(err?.detail));
        })
      );
  }

  Delete(id: string, factura: deleteFactura) {
    return this.http.post(`${environment.URL}/facturas/${id}/anular`, factura)
      .pipe(
        catchError(err => {
          return throwError(() => new Error(err?.detail));
        })
      )
  }

}
