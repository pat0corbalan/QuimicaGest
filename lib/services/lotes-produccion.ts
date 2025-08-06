import { supabase } from "../supabase"
import type { Database } from "../database.types"

type LoteProduccion = Database["public"]["Tables"]["lotes_produccion"]["Row"]
type LoteProduccionInsert = Database["public"]["Tables"]["lotes_produccion"]["Insert"]
type LoteProduccionUpdate = Database["public"]["Tables"]["lotes_produccion"]["Update"]
type MateriaPrimaLote = Database["public"]["Tables"]["materias_primas_lote"]["Row"]
type MateriaPrimaLoteInsert = Database["public"]["Tables"]["materias_primas_lote"]["Insert"]

export interface LoteConMateriasPrimas extends LoteProduccion {
  materias_primas: MateriaPrimaLote[]
}

export class LotesProduccionService {
  static async getAll(): Promise<LoteConMateriasPrimas[]> {
    const { data: lotes, error: lotesError } = await supabase
      .from("lotes_produccion")
      .select("*")
      .order("fecha_produccion", { ascending: false })

    if (lotesError) throw lotesError

    // Obtener materias primas para cada lote
    const lotesConMaterias = await Promise.all(
      lotes.map(async (lote) => {
        const { data: materias, error: materiasError } = await supabase
          .from("materias_primas_lote")
          .select("*")
          .eq("lote_id", lote.id)

        if (materiasError) throw materiasError

        return {
          ...lote,
          materias_primas: materias,
        }
      }),
    )

    return lotesConMaterias
  }

  static async getById(id: string): Promise<LoteConMateriasPrimas> {
    const { data: lote, error: loteError } = await supabase.from("lotes_produccion").select("*").eq("id", id).single()

    if (loteError) throw loteError

    const { data: materias, error: materiasError } = await supabase
      .from("materias_primas_lote")
      .select("*")
      .eq("lote_id", id)

    if (materiasError) throw materiasError

    return {
      ...lote,
      materias_primas: materias,
    }
  }

  static async create(lote: LoteProduccionInsert, materiasPrimas: Omit<MateriaPrimaLoteInsert, "lote_id">[]) {
    // Crear el lote
    const { data: nuevoLote, error: loteError } = await supabase.from("lotes_produccion").insert(lote).select().single()

    if (loteError) throw loteError

    // Crear las materias primas asociadas
    if (materiasPrimas.length > 0) {
      const materiasConLoteId = materiasPrimas.map((materia) => ({
        ...materia,
        lote_id: nuevoLote.id,
      }))

      const { error: materiasError } = await supabase.from("materias_primas_lote").insert(materiasConLoteId)

      if (materiasError) throw materiasError
    }

    return this.getById(nuevoLote.id)
  }

  static async update(id: string, lote: LoteProduccionUpdate) {
    const { data, error } = await supabase.from("lotes_produccion").update(lote).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async updateEstado(id: string, estado: "planificado" | "en_proceso" | "completado") {
    const { data, error } = await supabase.from("lotes_produccion").update({ estado }).eq("id", id).select().single()

    if (error) throw error
    return data
  }

  static async getByEstado(estado: "planificado" | "en_proceso" | "completado") {
    const { data, error } = await supabase
      .from("lotes_produccion")
      .select("*")
      .eq("estado", estado)
      .order("fecha_produccion")

    if (error) throw error
    return data
  }
}
