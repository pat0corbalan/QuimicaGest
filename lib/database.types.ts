export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      usuarios: {
        Row: {
          id: string
          email: string
          nombre: string
          rol: "admin" | "vendedor" | "operador"
          permisos: string[]
          activo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          nombre: string
          rol: "admin" | "vendedor" | "operador"
          permisos: string[]
          activo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          nombre?: string
          rol?: "admin" | "vendedor" | "operador"
          permisos?: string[]
          activo?: boolean
          updated_at?: string
        }
      }
      productos: {
        Row: {
          id: string
          nombre: string
          presentacion: string
          stock: number
          unidad: string
          precio_costo: number
          precio_minorista: number
          precio_mayorista: number
          stock_minimo: number
          lote: string | null
          fecha_produccion: string | null
          fecha_vencimiento: string | null
          activo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nombre: string
          presentacion: string
          stock: number
          unidad: string
          precio_costo: number
          precio_minorista: number
          precio_mayorista: number
          stock_minimo: number
          lote?: string | null
          fecha_produccion?: string | null
          fecha_vencimiento?: string | null
          activo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          presentacion?: string
          stock?: number
          unidad?: string
          precio_costo?: number
          precio_minorista?: number
          precio_mayorista?: number
          stock_minimo?: number
          lote?: string | null
          fecha_produccion?: string | null
          fecha_vencimiento?: string | null
          activo?: boolean
          updated_at?: string
        }
      }
      contactos: {
        Row: {
          id: string
          nombre: string
          tipo: "cliente" | "proveedor"
          tipo_cliente: "minorista" | "mayorista" | null
          cuit_dni: string
          telefono: string
          email: string
          direccion: string
          saldo_pendiente: number
          ultima_compra: string | null
          total_compras: number
          observaciones: string | null
          activo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          nombre: string
          tipo: "cliente" | "proveedor"
          tipo_cliente?: "minorista" | "mayorista" | null
          cuit_dni: string
          telefono: string
          email: string
          direccion: string
          saldo_pendiente?: number
          ultima_compra?: string | null
          total_compras?: number
          observaciones?: string | null
          activo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          nombre?: string
          tipo?: "cliente" | "proveedor"
          tipo_cliente?: "minorista" | "mayorista" | null
          cuit_dni?: string
          telefono?: string
          email?: string
          direccion?: string
          saldo_pendiente?: number
          ultima_compra?: string | null
          total_compras?: number
          observaciones?: string | null
          activo?: boolean
          updated_at?: string
        }
      }
      lotes_produccion: {
        Row: {
          id: string
          producto: string
          cantidad_producida: number
          unidad: string
          fecha_produccion: string
          fecha_vencimiento: string | null
          costo_total: number
          estado: "planificado" | "en_proceso" | "completado"
          observaciones: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          producto: string
          cantidad_producida: number
          unidad: string
          fecha_produccion: string
          fecha_vencimiento?: string | null
          costo_total: number
          estado?: "planificado" | "en_proceso" | "completado"
          observaciones?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          producto?: string
          cantidad_producida?: number
          unidad?: string
          fecha_produccion?: string
          fecha_vencimiento?: string | null
          costo_total?: number
          estado?: "planificado" | "en_proceso" | "completado"
          observaciones?: string | null
          updated_at?: string
        }
      }
      materias_primas_lote: {
        Row: {
          id: string
          lote_id: string
          nombre: string
          cantidad: number
          unidad: string
          costo: number
          created_at: string
        }
        Insert: {
          id?: string
          lote_id: string
          nombre: string
          cantidad: number
          unidad: string
          costo: number
          created_at?: string
        }
        Update: {
          id?: string
          lote_id?: string
          nombre?: string
          cantidad?: number
          unidad?: string
          costo?: number
        }
      }
      movimientos: {
        Row: {
          id: string
          fecha: string
          tipo: "venta" | "compra" | "produccion" | "ajuste" | "perdida"
          producto: string
          cantidad: number
          precio_unitario: number
          total: number
          contacto_id: string | null
          observaciones: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          fecha: string
          tipo: "venta" | "compra" | "produccion" | "ajuste" | "perdida"
          producto: string
          cantidad: number
          precio_unitario: number
          total: number
          contacto_id?: string | null
          observaciones?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          fecha?: string
          tipo?: "venta" | "compra" | "produccion" | "ajuste" | "perdida"
          producto?: string
          cantidad?: number
          precio_unitario?: number
          total?: number
          contacto_id?: string | null
          observaciones?: string | null
          updated_at?: string
        }
      }
      facturas: {
        Row: {
          id: string
          numero: string
          fecha: string
          contacto_id: string
          tipo_cliente: "minorista" | "mayorista"
          forma_pago: string
          subtotal: number
          iva: number
          total: number
          estado: "pendiente" | "pagada" | "vencida"
          observaciones: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          numero: string
          fecha: string
          contacto_id: string
          tipo_cliente: "minorista" | "mayorista"
          forma_pago: string
          subtotal: number
          iva: number
          total: number
          estado?: "pendiente" | "pagada" | "vencida"
          observaciones?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          numero?: string
          fecha?: string
          contacto_id?: string
          tipo_cliente?: "minorista" | "mayorista"
          forma_pago?: string
          subtotal?: number
          iva?: number
          total?: number
          estado?: "pendiente" | "pagada" | "vencida"
          observaciones?: string | null
          updated_at?: string
        }
      }
      productos_factura: {
        Row: {
          id: string
          factura_id: string
          producto_id: string
          cantidad: number
          precio_unitario: number
          descuento: number
          subtotal: number
          created_at: string
        }
        Insert: {
          id?: string
          factura_id: string
          producto_id: string
          cantidad: number
          precio_unitario: number
          descuento: number
          subtotal: number
          created_at?: string
        }
        Update: {
          id?: string
          factura_id?: string
          producto_id?: string
          cantidad?: number
          precio_unitario?: number
          descuento?: number
          subtotal?: number
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
