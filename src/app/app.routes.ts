
import { Routes } from '@angular/router';
import { HomePage } from './shared/pages/home-page/home-page';
import { Register } from './Auth/page/register/register';

export const routes: Routes = [
  {
    path: "",
    component: HomePage,
  },
  {
    path: "register",
    component: Register
  },
  {
    path: "dashboard",
    loadChildren: () => import("./dashboard/dashboard.routes")
  },
  {
    path: "**",
    redirectTo: ""
  }
];
