import { Component, inject, signal } from '@angular/core';
import { auth } from '../../../Auth/interface/Auth';
import { AuthServices } from '../../../Auth/services/authservices';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.html',
  styleUrl: "./home-page.css"
})
export class HomePage {
  identificador = signal("");
  password = signal("");
  authservices = inject(AuthServices);
  isError = signal("");
  private router = inject(Router);

  loguear(iden: string, password: string) {
    this.identificador.set(iden);
    this.password.set(password);
    const usuario: auth = {
      identificador: this.identificador(),
      password: this.password(),
    }
    console.log(usuario)
    this.authservices.login(usuario).subscribe({
      next: (response => {
        this.router.navigate(["./dashboard/category"]);
        console.log(response);
      }),
      error: ((err) => {
        const message = err.error?.detail || "Usuario o contraseña incorrecta";
        this.isError.set(message);

        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }
}
