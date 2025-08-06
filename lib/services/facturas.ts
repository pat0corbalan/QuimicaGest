import { supabase } from "../supabase"
import type { Database } from "../database.types"

type Factura = Database["public"]["Tables"]["facturas"]["Row"]
type FacturaInsert = Database["public"]["Tables"]["facturas"]["Insert"]
type ProductoFactura = Database["public"]["Tables"]["productos_factura"]["Row"]
type ProductoFacturaInsert = Database["public"]["Tables"]["productos_factura"]["Insert"]

export interface FacturaCompleta extends Factura {
  contacto: {
    id: string
    nombre: string
    tipo: "cliente" | "proveedor"
    tipo_cliente?: "minorista" | "mayorista"
    cuit_dni: string
    email: string
  }
  productos: (ProductoFactura & {
    producto: {
      id: string
      nombre: string
      presentacion: string
    }
  })[]
}

export class FacturasService {
  static async getAll(): Promise<FacturaCompleta[]> {
    const { data, error } = await supabase
      .from("facturas")
      .select(`
        *,
        contacto:contactos(id, nombre, tipo, tipo_cliente, cuit_dni, email),
        productos:productos_factura(
          *,
          producto:productos(id, nombre, presentacion)
        )
      `)
      .order("fecha", { ascending: false })

    if (error) throw error
    return data as FacturaCompleta[]
  }

  static async getById(id: string): Promise<FacturaCompleta> {
    const { data, error } = await supabase
      .from("facturas")
      .select(`
        *,
        contacto:contactos(id, nombre, tipo, tipo_cliente, cuit_dni, email),
        productos:productos_factura(
          *,
          producto:productos(id, nombre, presentacion)
        )
      `)
      .eq("id", id)
      .single()

    if (error) throw error
    return data as FacturaCompleta
  }

  static async create(factura: FacturaInsert, productos: Omit<ProductoFacturaInsert, "factura_id">[]) {
    // Crear la factura
    const { data: nuevaFactura, error: facturaError } = await supabase
      .from("facturas")
      .insert(factura)
      .select()
      .single()

    if (facturaError) throw facturaError

    // Crear los productos de la factura
    if (productos.length > 0) {
      const productosConFacturaId = productos.map((producto) => ({
        ...producto,
        factura_id: nuevaFactura.id,
      }))

      const { error: productosError } = await supabase.from("productos_factura").insert(productosConFacturaId)

      if (productosError) throw productosError

      // Actualizar stock de productos
      for (const producto of productos) {
        const { error: stockError } = await supabase.rpc("actualizar_stock", {
          producto_id: producto.producto_id,
          cantidad: -producto.cantidad,
        })

        if (stockError) {
          console.error("Error actualizando stock:", stockError)
        }
      }

      // Crear movimiento de venta
      const movimiento = {
        fecha: factura.fecha,
        tipo: "venta" as const,
        producto: productos.map((p) => `${p.cantidad} unidades`).join(", "),
        cantidad: productos.reduce((sum, p) => sum + p.cantidad, 0),
        precio_unitario: factura.total / productos.reduce((sum, p) => sum + p.cantidad, 0),
        total: factura.total,
        contacto_id: factura.contacto_id,
        observaciones: `Factura ${factura.numero}`,
      }

      const { error: movimientoError } = await supabase.from("movimientos").insert(movimiento)

      if (movimientoError) {
        console.error("Error creando movimiento:", movimientoError)
      }
    }

    return this.getById(nuevaFactura.id)
  }

  static async updateEstado(id: string, estado: "pendiente" | "pagada" | "vencida") {
    const { data, error } = await supabase.from("facturas").update({ estado }).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async getProximoNumero() {
    const { data, error } = await supabase
      .from("facturas")
      .select("numero")
      .order("numero", { ascending: false })
      .limit(1)

    if (error) throw error

    if (data.length === 0) {
      return "0001-00000001"
    }

    const ultimoNumero = data[0].numero
    const partes = ultimoNumero.split("-")
    const numero = Number.parseInt(partes[1]) + 1
    return `0001-${numero.toString().padStart(8, "0")}`
  }
}
