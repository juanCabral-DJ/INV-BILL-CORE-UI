export interface UserResponse {
  access_token: string;
  autenticado: boolean;
  mensaje: string;
  usuario: Usuario;
}

export interface Usuario {
  username: string;
  correo: string;
  is_active: boolean;
  id: string;
}

export interface auth {
  identificador: string;
  password: string;
}

export interface register {
  username: string;
  correo: string;
  password: string;
  isActive: boolean;
}
