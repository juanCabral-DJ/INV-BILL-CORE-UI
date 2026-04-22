import { Routes } from "@angular/router";
import { Dashboard } from "./pages/dashboard/dashboard";
import { Products } from "../products/pages/products";
import { ProductsCreate } from "../products/pages/productsCreate/productsCreate";
import { ProductsEdit } from "../products/pages/ProductsEdit/ProductsEdit";
import { Category } from "../categoria/pages/category/category";
import { CategoryCreate } from "../categoria/pages/category/categoryCreate/categoryCreate";
import { CategoryEdit } from "../categoria/pages/category/categoryEdit/categoryEdit";
import { Movimientos } from "../movimientos/pages/movimientos";
import { MovementsCreate } from "../movimientos/pages/MovementsCreate/MovementsCreate";
import { Pos } from '../Pos/pages/pos/pos';
import { FacturasList } from "../Pos/pages/Facturas-list/Facturas-list";
import { Reportes } from "../reportes/pages/reportes";
export const DashboardRoutes: Routes = [
  {
    path: "",
    component: Dashboard,
    children: [
      {
        path: "category",
        component: Category
      },
      {
        path: "category/create",
        component: CategoryCreate
      },
      {
        path: "category/edit/:id",
        component: CategoryEdit
      },
      {
        path: "products",
        component: Products,
      },
      {
        path: "products/create",
        component: ProductsCreate
      },
      {
        path: "products/edit/:id",
        component: ProductsEdit
      },
      {
        path: "movimientos",
        component: Movimientos
      },
      {
        path: "movimientos/create",
        component: MovementsCreate
      },
      {
        path: "facturas",
        component: FacturasList
      },
      {
        path: "facturas/create",
        component: Pos
      },
      {
        path: "reportes",
        component: Reportes
      },
    ]
  },
  {
    path: "**",
    redirectTo: "category"
  }
];

export default DashboardRoutes;
