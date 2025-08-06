import { supabase } from "../supabase"
import type { Database } from "../database.types"

type Movimiento = Database["public"]["Tables"]["movimientos"]["Row"]
type MovimientoInsert = Database["public"]["Tables"]["movimientos"]["Insert"]

export interface MovimientoConContacto extends Movimiento {
  contacto?: {
    id: string
    nombre: string
    tipo: "cliente" | "proveedor"
  }
}

export class MovimientosService {
  static async getAll(): Promise<MovimientoConContacto[]> {
    const { data, error } = await supabase
      .from("movimientos")
      .select(`
        *,
        contacto:contactos(id, nombre, tipo)
      `)
      .order("fecha", { ascending: false })

    if (error) throw error
    return data as MovimientoConContacto[]
  }

  static async getByTipo(tipo: "venta" | "compra" | "produccion" | "ajuste" | "perdida") {
    const { data, error } = await supabase
      .from("movimientos")
      .select(`
        *,
        contacto:contactos(id, nombre, tipo)
      `)
      .eq("tipo", tipo)
      .order("fecha", { ascending: false })

    if (error) throw error
    return data as MovimientoConContacto[]
  }

  static async getByFecha(fechaDesde: string, fechaHasta: string) {
    const { data, error } = await supabase
      .from("movimientos")
      .select(`
        *,
        contacto:contactos(id, nombre, tipo)
      `)
      .gte("fecha", fechaDesde)
      .lte("fecha", fechaHasta)
      .order("fecha", { ascending: false })

    if (error) throw error
    return data as MovimientoConContacto[]
  }

  static async create(movimiento: MovimientoInsert) {
    const { data, error } = await supabase.from("movimientos").insert(movimiento).select().single()

    if (error) throw error
    return data
  }

  static async getResumenVentas(fechaDesde?: string, fechaHasta?: string) {
    let query = supabase.from("movimientos").select("total").eq("tipo", "venta")

    if (fechaDesde) query = query.gte("fecha", fechaDesde)
    if (fechaHasta) query = query.lte("fecha", fechaHasta)

    const { data, error } = await query

    if (error) throw error

    const totalVentas = data.reduce((sum, mov) => sum + mov.total, 0)
    return { totalVentas, cantidadVentas: data.length }
  }

  static async getAnalisisProductos() {
    const { data, error } = await supabase.from("movimientos").select("producto, tipo, cantidad, total")

    if (error) throw error

    const analisis = data.reduce(
      (acc, mov) => {
        if (!acc[mov.producto]) {
          acc[mov.producto] = {
            producto: mov.producto,
            ventas: 0,
            costos: 0,
            cantidadVendida: 0,
            margen: 0,
          }
        }

        if (mov.tipo === "venta") {
          acc[mov.producto].ventas += mov.total
          acc[mov.producto].cantidadVendida += mov.cantidad
        } else if (mov.tipo === "produccion" || mov.tipo === "compra") {
          acc[mov.producto].costos += mov.total
        }

        acc[mov.producto].margen = acc[mov.producto].ventas - acc[mov.producto].costos

        return acc
      },
      {} as Record<string, any>,
    )

    return Object.values(analisis)
  }
}
