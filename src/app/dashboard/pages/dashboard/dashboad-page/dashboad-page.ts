import { Component, inject, OnInit, signal } from '@angular/core';
import { ServiceFactura } from '../../../../Pos/services/services';
import { DashboardList } from "../dashboard-list/dashboard-list";
import { factura } from '../../../../Pos/interface/factura';
import { Productsservices } from '../../../../products/services/productsservices';
import { products } from '../../../../products/interface/products';

@Component({
  selector: 'app-dashboad-page',
  imports: [DashboardList],
  templateUrl: './dashboad-page.html',
  styleUrl: "./dashboard-page.css"
})
export class DashboadPage implements OnInit {
  facturaServices = inject(ServiceFactura);
  productsservices = inject(Productsservices);
  facturas = signal<factura[]>([]);
  products = signal<products[]>([]);

  ngOnInit(): void {
    this.getFacturas();
    this.getProducts()
  }

  getFacturas() {
    this.facturaServices.GetFactura().subscribe({
      next: ((facturas) => {
        this.facturas.set(facturas);
      })
    })
  }

  getFacturasTotal(): number {

    let total: number = 0;

    this.facturas().forEach(factura => {
      total += +factura.monto_total;
    });
    return total;
  }

  getFacturaActive(): number {
    let total: number = 0;

    this.facturas().forEach(factura => {
      if (factura.estado === "PAGADA") {
        ++total;
      }
    })
    return total;
  }

  getProducts() {
    this.productsservices.GetProducts(0, 1000).subscribe({
      next: ((productos) => {
        this.products.set(productos);
      })
    })

  }

  getProductsStockLow(): number {
    let total: number = 0;

    this.products().forEach((products) => {
      if (products.stock_actual <= 5) {
        ++total;
      }
    })
    return total;
  }

  getProductsTotal(): number {
    let total: number = 0;

    this.products().forEach((products) => {
      if (products.is_active === true) {
        ++total;
      }
    })
    return total;
  }
}
