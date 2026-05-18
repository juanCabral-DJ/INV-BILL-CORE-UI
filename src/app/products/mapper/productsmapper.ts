import { ProductsResponse, conteo } from '../interface/products';

export class mapperproducts {
  static MaptoProduct(products: ProductsResponse) {
    return {
      categoria_id: products.categoria_id,
      nombre: products.nombre,
      descripcion: products.descripcion,
      precio_venta: products.precio_venta,
      stock_actual: products.stock_actual,
      is_active: products.is_active,
      precio_compra: products.precio_compra,
      id: products.id
    }
  }

  static MapToProductsArray(products: ProductsResponse[]) {
    return products.map(this.MaptoProduct);
  }

  static MaptoConteo(conteo: conteo) {
    return {
      total: conteo.total,
    }
  }
}
