export interface FacturaResponse {
  cliente_nombre: string;
  usuario_vendedor: string;
  is_active: boolean;
  id: string;
  numero_factura: number;
  fecha_emision: Date;
  monto_total: string;
  estado: string;
  motivo_anulacion: null;
  detalles: DetalleResponse[];
}

export interface factura {
  cliente_nombre: string;
  usuario_vendedor: string;
  id: string;
  estado: string;
  numero_factura?: number;
  fecha_emision: Date;
  monto_total: string;
}
export interface FacturaCreate {
  cliente_nombre: string;
  usuario_vendedor: string;
  monto_pagado: number;
  is_active: boolean;
  detalles: Detalle[];
}

export interface Detalle {
  producto_id: string;
  cantidad: number;
}

export interface DetalleResponse {
  id: string;
  producto_id: string;
  cantidad: number;
  precio_unitario: string;
  subtotal: string;
}

export interface deleteFactura {
  motivo_anulacion: string;
  usuario_responsable: string;
}
