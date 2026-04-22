import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { catchError, map, Observable, throwError } from 'rxjs';
import { MapperMovements } from '../mappers/MapperMovements';
import { MovementsCounts, MovementsCreated, MovementsResponse } from '../interface/movements';

@Injectable({ providedIn: 'root' })
export class movementsServices {

  private http = inject(HttpClient);

  GetMovements(offset: number) {
    return this.http.get<MovementsResponse[]>(`${environment.URL}/inventario/movimientos`, {
      params: {
        offset: offset
      }
    })
      .pipe(
        map(mov => MapperMovements.MapToMovementsArray(mov)),
        catchError(error => {
          return throwError(() => new Error(error?.detail));
        })
      );
  }

  GetCountsMovements() {
    return this.http.get<MovementsCounts>(`${environment.URL}/inventario/movimientos/resumen`)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(error));
        })
      );
  }

  saveMovements(mov: MovementsCreated) {
    return this.http.post(`${environment.URL}/inventario/movimientos`, mov)
      .pipe(
        catchError(err => {
          return throwError(() => new Error(err));
        })
      );
  }

}
