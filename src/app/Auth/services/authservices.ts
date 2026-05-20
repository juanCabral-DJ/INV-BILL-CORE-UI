import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { auth, register, UserResponse, Usuario } from '../interface/Auth';
import { catchError, Observable, tap, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthServices {
  private http = inject(HttpClient);


  login(usuario: auth): Observable<Usuario> {
    return this.http.post<Usuario>(`${environment.URL}/auth/login`, usuario)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(error));
        })
      );
  }

  register(user: register): Observable<Usuario> {
    return this.http.post<Usuario>(`${environment.URL}/auth/register`, user)
      .pipe(
        catchError(error => {
          return throwError(() => new Error(error));
        })
      );
  }
}
