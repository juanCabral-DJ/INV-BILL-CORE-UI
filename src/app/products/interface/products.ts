export interface ProductsCreated {
  categoria_id?: string;
  nombre: string;
  descripcion: string;
  precio_venta: number;
  precio_compra: number;
}

export interface ProductsEdited {
  nombre: string;
  descripcion: string;
  precio_venta: number;
  precio_compra: number;
}

export interface ProductsResponse {
  categoria_id: string;
  nombre: string;
  descripcion: string;
  precio_venta: number;
  precio_compra: number;
  is_active: boolean;
  id: string;
  stock_actual: number;
}

export interface products {
  categoria_id?: string
  nombre: string;
  descripcion: string;
  precio_venta: number;
  stock_actual: number;
  is_active: boolean;
  precio_compra: number;
  id: string
}

export interface conteo {
  total: number;
}
