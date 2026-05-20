import { Component, input } from '@angular/core';
import { factura } from '../../../../Pos/interface/factura';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard-list',
  imports: [DatePipe],
  templateUrl: './dashboard-list.html',
  styleUrl: './dashboard-list.css',
})
export class DashboardList {
  facturas = input.required<factura[]>();

}
