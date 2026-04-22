import { CategoryResponse } from "../interface/categoryresponse";

export class mapCategory {
  static MapToCategory(categoryresponse: CategoryResponse) {
    return {
      nombre: categoryresponse.nombre,
      descripcion: categoryresponse.descripcion,
      id: categoryresponse.id
    }
  }
  static MapToArrayCategory(categoryresponse: CategoryResponse[]) {
    return categoryresponse.map(this.MapToCategory);
  }
}
