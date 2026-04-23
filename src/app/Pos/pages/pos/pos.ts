import { Component, inject, signal } from '@angular/core';
import { Productsservices } from '../../../products/services/productsservices';
import { products } from '../../../products/interface/products';
import { DecimalPipe } from '@angular/common';
import { ServiceFactura } from '../../services/services';
import { Detalle, FacturaCreate } from '../../interface/factura';
import { RouterLink } from "@angular/router";

interface PosItem extends products {
  cantidad: number;
}

@Component({
  selector: 'app-pos',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './pos.html',
  styleUrl: './pos.css'
})
export class Pos {
  private readonly productsService = inject(Productsservices);
  private readonly facturaservices = inject(ServiceFactura);
  readonly availableProducts = signal<products[]>([]);
  readonly tableItems = signal<PosItem[]>([]);
  readonly selectedProductId = signal('');
  readonly isError = signal('');
  readonly isSuccess = signal("");
  readonly cliente = signal("");
  readonly monto_pagado = signal(0);
  readonly vendedor = signal("");
  vendedores = ["Hilary", "Elizabeth", "Lisbeth"]

  constructor() {
    this.loadProducts();
  }

  saveFactura() {
    if (this.tableItems().length === 0) {
      this.isError.set('Agrega al menos un producto antes de guardar la factura');
      return;
    }

    const detalles: Detalle[] = this.tableItems().map(item => ({
      producto_id: item.id,
      cantidad: item.cantidad
    }));

    const factura: FacturaCreate = {
      cliente_nombre: this.cliente(),
      usuario_vendedor: this.vendedor(),
      monto_pagado: this.monto_pagado(),
      is_active: true,
      detalles
    };
    this.facturaservices.SaveFactura(factura).subscribe({
      next: (factura) => {
        this.isError.set('');
        this.isSuccess.set("Factura creada correctamente");
        this.cliente.set("");
        this.vendedor.set("");
        this.monto_pagado.set(0);
        this.tableItems.set([]);
        setTimeout(() => {
          this.isSuccess.set("");
          this.imprimirFactura(factura.id);
        }, 1800)

      },
      error: (err) => {
        const message = err?.error?.detail || err?.message || 'No se pudo guardar la factura revisa el stock o monto pagado';
        this.isError.set(message);

        setTimeout(() => {
          this.isError.set("")
        }, 1800);
      }
    });
  }

  imprimirFactura(id: string) {
    return this.facturaservices.ImprimirFact(id).subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = `ticket-${id}.pdf`;
        link.click();

        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.isError.set(err?.error?.detail || err?.message || "No se pudo descargar la factura");
        setTimeout(() => {
          this.isError.set("");
        }, 1800);
      }
    })
  }

  loadProducts() {
    this.productsService.GetProducts(0, 100).subscribe({
      next: (response) => {
        this.availableProducts.set(
          response.filter(product => product.is_active && product.stock_actual > 0)
        );
        this.isError.set('');
      },
      error: (err) => {
        const message = err?.error?.detail || err?.message || 'No se pudieron cargar los productos';
        this.isError.set(message);
      }
    });
  }

  onProductSelected(productId: string) {
    this.selectedProductId.set(productId);
  }

  openModal(modal: HTMLDialogElement) {
    modal.showModal();
  }

  addSelectedProduct(modal: HTMLDialogElement) {
    const productId = this.selectedProductId();
    if (!productId) {
      return;
    }

    const product = this.availableProducts().find(item => item.id === productId);
    if (!product) {
      return;
    }

    this.tableItems.update((items) => {
      const existingProduct = items.find(item => item.id === product.id);
      if (existingProduct) {
        return items.map(item =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }

      return [...items, { ...product, cantidad: 1 }];
    });

    this.selectedProductId.set('');
    modal.close();
  }

  increaseQuantity(productId: string) {
    this.tableItems.update(items =>
      items.map(item =>
        item.id === productId ? { ...item, cantidad: item.cantidad + 1 } : item
      )
    );
  }

  decreaseQuantity(productId: string) {
    this.tableItems.update(items =>
      items
        .map(item =>
          item.id === productId ? { ...item, cantidad: item.cantidad - 1 } : item
        )
        .filter(item => item.cantidad > 0)
    );
  }

  removeProduct(productId: string) {
    this.tableItems.update(items => items.filter(item => item.id !== productId));
  }

  private roundToTwoDecimals(value: number) {
    return Number(value.toFixed(2));
  }

  getSubtotal(item: PosItem) {
    return this.roundToTwoDecimals(item.cantidad * item.precio_venta);
  }

  getTotal() {
    const total = this.tableItems().reduce((acc, item) => acc + (item.cantidad * item.precio_venta), 0);
    return this.roundToTwoDecimals(total);
  }

  getItbis() {
    return this.roundToTwoDecimals(this.getTotal() * 0.18);
  }

  getSubTotalGeneral() {
    return this.roundToTwoDecimals(this.getTotal() - this.getItbis());
  }
}
