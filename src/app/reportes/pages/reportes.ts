import { Component, inject, signal } from '@angular/core';
import { HeaderReportes } from "../components/header-reportes/header-reportes";
import { ServiceReportes } from '../services/services';

@Component({
  selector: 'app-reportes',
  imports: [HeaderReportes],
  templateUrl: './reportes.html',
  styleUrl: "./reportes.css"
})
export class Reportes {

  private readonly services = inject(ServiceReportes);
  isSuccess = signal("");
  isError = signal("");


  GetMovimientos() {
    return this.services.GetMovimientosReport().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reporte_Movimiento.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
        this.isSuccess.set("Reporte exportado con exito");

        setTimeout(() => {
          this.isSuccess.set("");
        }, 1800);
      },
      error: (error) => {
        this.isError.set(error.error?.detail || "No se pudo exportar el reporte de movimientos");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      }
    });
  }

  GetVentas() {
    return this.services.GetVentasReport().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reporte_Ventas.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
        this.isSuccess.set("Reporte exportado con exito");

        setTimeout(() => {
          this.isSuccess.set("");
        }, 1800);
      },
      error: (error) => {
        this.isError.set(error.error?.detail || "No se pudo exportar el reporte de ventas");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      }
    });
  }

  GetInventario() {
    return this.services.GetInventarioReport().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'reporte_Inventario.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
        this.isSuccess.set("Reporte exportado con exito");

        setTimeout(() => {
          this.isSuccess.set("");
        }, 1800);
      },
      error: (error) => {
        this.isError.set(error.error?.detail || "No se pudo exportar el reporte de inventario");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      }
    });
  }

}
