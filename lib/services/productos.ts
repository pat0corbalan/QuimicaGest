import { supabase } from "../supabase"
import type { Database } from "../database.types"

type Producto = Database["public"]["Tables"]["productos"]["Row"]
type ProductoInsert = Database["public"]["Tables"]["productos"]["Insert"]
type ProductoUpdate = Database["public"]["Tables"]["productos"]["Update"]

export class ProductosService {
  static async getAll() {
    const { data, error } = await supabase.from("productos").select("*").eq("activo", true).order("nombre")

    if (error) throw error
    return data
  }

  static async getById(id: string) {
    const { data, error } = await supabase.from("productos").select("*").eq("id", id).eq("activo", true).single()

    if (error) throw error
    return data
  }

  static async create(producto: ProductoInsert) {
    const { data, error } = await supabase.from("productos").insert(producto).select().single()

    if (error) throw error
    return data
  }

  static async update(id: string, producto: ProductoUpdate) {
    const { data, error } = await supabase.from("productos").update(producto).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async delete(id: string) {
    const { data, error } = await supabase.from("productos").update({ activo: false }).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async getStockCritico() {
    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .eq("activo", true)
      .filter("stock", "lte", "stock_minimo")
      .order("stock")

    if (error) throw error
    return data
  }

  static async updateStock(id: string, cantidad: number, operacion: "suma" | "resta") {
    // Primero obtenemos el stock actual
    const { data: producto, error: getError } = await supabase.from("productos").select("stock").eq("id", id).single()

    if (getError) throw getError

    const nuevoStock = operacion === "suma" ? producto.stock + cantidad : producto.stock - cantidad

    if (nuevoStock < 0) {
      throw new Error("Stock insuficiente")
    }

    const { data, error } = await supabase
      .from("productos")
      .update({ stock: nuevoStock })
      .eq("id", id)
      .select()
      .single()

    if (error) throw error
    return data
  }
}
