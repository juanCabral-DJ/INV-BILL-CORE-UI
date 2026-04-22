export interface MovementsResponse {
  producto_id: string;
  producto_nombre: string;
  tipo_movimiento: string;
  cantidad: number;
  motivo: string;
  usuario_responsable: string;
  referencia: string;
  is_active: boolean;
  id: string;
  fecha_movimiento: Date;
}

export interface Movements {
  producto_nombre: string;
  tipo_movimiento: string;
  cantidad: number;
  motivo: string;
  usuario_responsable: string;
  fecha_movimiento: Date;
}

export interface MovementsCounts {
  total_movements: number;
  inventory_inflow: number;
  inventory_outflow: number;
}

export interface MovementsCreated {
  producto_id: string;
  tipo_movimiento: string;
  cantidad: number;
  motivo: string;
  usuario_responsable: string;
  referencia: string;
  fecha_movimiento: Date;
  isActive: boolean;
}

