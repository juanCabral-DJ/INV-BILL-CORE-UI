
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from "@angular/router";
import { SideMenu } from "../../components/side-menu/side-menu";

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, SideMenu],
  templateUrl: './dashboard.html',
  styleUrl: "./dashboard.css"
})
export class Dashboard {

  router = inject(Router);

  constructor() {
    this.router.navigate(["/dashboard/category"]);
  }
}
