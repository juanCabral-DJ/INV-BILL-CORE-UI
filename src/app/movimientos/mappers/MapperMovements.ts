import { Movements, MovementsCounts, MovementsResponse } from "../interface/movements";

export class MapperMovements {
  static MapTomovements(mov: MovementsResponse): Movements {
    return {
      producto_nombre: mov.producto_nombre,
      tipo_movimiento: mov.tipo_movimiento,
      cantidad: mov.cantidad,
      fecha_movimiento: mov.fecha_movimiento,
      motivo: mov.motivo,
      usuario_responsable: mov.usuario_responsable
    }
  }

  static MapToMovementsArray(mov: MovementsResponse[]): Movements[] {
    return mov.map(this.MapTomovements);
  }

  // static MapToConteo(conteo: MovementsCounts) {

  // }
}
