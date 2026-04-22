import { Component, input } from '@angular/core';
import { conteo } from '../../interface/products';

@Component({
  selector: 'app-stat-products',
  imports: [],
  templateUrl: './stat-products.html',
  styleUrl: "./stat-products.css"
})
export class StatProducts {

  total_low = input.required<conteo>();
  total_inventario = input.required<conteo>();
  total_active = input.required<conteo>();
}
