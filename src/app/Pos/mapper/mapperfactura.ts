import { factura, FacturaResponse } from "../interface/factura";

export class mapperfacturas {
  static MapToFactura(Fact: FacturaResponse): factura {
    return {
      cliente_nombre: Fact.cliente_nombre,
      fecha_emision: Fact.fecha_emision,
      id: Fact.id,
      monto_total: Fact.monto_total,
      usuario_vendedor: Fact.usuario_vendedor,
      numero_factura: Fact.numero_factura,
      estado: Fact.estado,
    }
  }

  static MapToFacturaArray(fact: FacturaResponse[]): factura[] {
    return fact.map(this.MapToFactura);
  }
}
