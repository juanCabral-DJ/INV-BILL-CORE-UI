import { Movimientos } from '../../../../movimientos/pages/movimientos';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.html',
  styleUrl: "./side-menu-options.css"
})
export class SideMenuOptions {
  menuOptions = [
    {
      icon: "fa-solid fa-business-time",
      label: "Dashboard",
      route: "inicio"
    },
    {
      icon: "fa-solid fa-shop",
      label: "Category",
      route: "category"
    },
    {
      icon: "fa-brands fa-product-hunt",
      label: "Products",
      route: "products"
    },
    {
      icon: "fa-solid fa-boxes-stacked",
      label: "Movements",
      route: "movimientos"
    },
    {
      icon: "fa-solid fa-cash-register",
      label: "Point of sale",
      route: "facturas"
    },
    {
      icon: "fa-solid fa-chart-line",
      label: "Reports",
      route: "reportes"
    },
  ]
}
