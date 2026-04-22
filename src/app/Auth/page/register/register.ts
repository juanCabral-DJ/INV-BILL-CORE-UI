import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { register } from '../../interface/Auth';
import { AuthServices } from '../../services/authservices';


@Component({
  selector: 'app-registe',
  imports: [RouterLink],
  templateUrl: './register.html',
  styleUrl: "./register.css"
})
export class Register {
  router = inject(Router);
  authservices = inject(AuthServices);
  isError = signal("");

  registrar(name: string, correo: string, password: string) {
    const user: register = {
      username: name,
      correo: correo,
      password: password,
      isActive: true
    }

    console.log(user)

    this.authservices.register(user).subscribe({
      next: (user => {
        this.router.navigate(["/"]);
      }),
      error: ((err) => {
        const message = err.error?.detail || "El usuario o correo ya existe";
        this.isError.set(message);

        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      })
    })
  }
}
