import { Component, inject, signal } from '@angular/core';
import { HeaderFactura } from "../../components/header-factura/header-factura";
import { deleteFactura, factura } from '../../interface/factura';
import { ServiceFactura } from '../../services/services';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-facturas-list',
  imports: [HeaderFactura, DatePipe],
  templateUrl: './Facturas-list.html',
  styleUrl: "./factura-list.css"
})
export class FacturasList {

  services = inject(ServiceFactura);
  isError = signal("");
  isSuccess = signal("")
  info = signal<factura[]>([]);
  offset = signal(0);
  motivo = signal("");
  responsable = signal("")
  id = signal("");

  constructor() {
    this.GetFactura()
  }

  FacturaPre() {
    if (this.offset() > 0) {
      this.offset.update(off => off - 15);
      this.GetFactura(this.offset());
    }


  }
  FacturaNext() {
    if (this.offset() >= 0) {
      this.offset.update(off => off + 15);
      this.GetFactura(this.offset());
    }

  }

  GetFactura(offset?: number | 0) {
    return this.services.GetFactura(offset).subscribe({
      next: (facturas) => {
        this.info.set(facturas);
        this.isError.set("");

      },
      error: (err) => {
        this.isError.set(err.error?.detail || "No se pudieron cargar las facturas");
      }
    })
  }

  DownloadFactura(id: string) {
    return this.services.ImprimirFact(id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `ticket-${id}.pdf`;
        link.click();

        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.isError.set(err.error?.detail || "No se pudo descargar la factura");
      }
    })
  }

  AnularFactura() {
    const factura: deleteFactura = {
      motivo_anulacion: this.motivo(),
      usuario_responsable: this.responsable()
    }
    this.services.Delete(this.id(), factura).subscribe({
      next: () => {
        this.isSuccess.set("Factura anulada con exito");

        setTimeout(() => {
          this.isSuccess.set("")
          this.GetFactura()
        }, 1800);
      },
      error: (err => {
        this.isError.set(err.error?.detail || "No se pudo anular la factura")

        setTimeout(() => {
          this.isError.set("")
        }, 1800);
      })
    })
  }


}
