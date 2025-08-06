import { supabase } from "../supabase"
import type { Database } from "../database.types"

type Contacto = Database["public"]["Tables"]["contactos"]["Row"]
type ContactoInsert = Database["public"]["Tables"]["contactos"]["Insert"]
type ContactoUpdate = Database["public"]["Tables"]["contactos"]["Update"]

export class ContactosService {
  static async getAll() {
    const { data, error } = await supabase.from("contactos").select("*").eq("activo", true).order("nombre")

    if (error) throw error
    return data
  }

  static async getById(id: string) {
    const { data, error } = await supabase.from("contactos").select("*").eq("id", id).eq("activo", true).single()

    if (error) throw error
    return data
  }

  static async getByTipo(tipo: "cliente" | "proveedor") {
    const { data, error } = await supabase
      .from("contactos")
      .select("*")
      .eq("tipo", tipo)
      .eq("activo", true)
      .order("nombre")

    if (error) throw error
    return data
  }

  static async create(contacto: ContactoInsert) {
    const { data, error } = await supabase.from("contactos").insert(contacto).select().single()

    if (error) throw error
    return data
  }

  static async update(id: string, contacto: ContactoUpdate) {
    const { data, error } = await supabase.from("contactos").update(contacto).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async delete(id: string) {
    const { data, error } = await supabase.from("contactos").update({ activo: false }).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async getSaldosPendientes() {
    const { data, error } = await supabase
      .from("contactos")
      .select("*")
      .eq("activo", true)
      .neq("saldo_pendiente", 0)
      .order("saldo_pendiente", { ascending: false })

    if (error) throw error
    return data
  }

  static async updateSaldo(id: string, nuevoSaldo: number) {
    const { data, error } = await supabase
      .from("contactos")
      .update({ saldo_pendiente: nuevoSaldo })
      .eq("id", id)
      .select()
      .single()

    if (error) throw error
    return data
  }
}
