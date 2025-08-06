"use client"

import { useState, useEffect } from "react"
import { ContactosService } from "../services/contactos"
import type { Database } from "../database.types"

type Contacto = Database["public"]["Tables"]["contactos"]["Row"]

export function useContactos() {
  const [contactos, setContactos] = useState<Contacto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchContactos = async () => {
    try {
      setLoading(true)
      const data = await ContactosService.getAll()
      setContactos(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  const createContacto = async (contacto: Database["public"]["Tables"]["contactos"]["Insert"]) => {
    try {
      const nuevoContacto = await ContactosService.create(contacto)
      setContactos((prev) => [...prev, nuevoContacto])
      return nuevoContacto
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear contacto")
      throw err
    }
  }

  const updateContacto = async (id: string, contacto: Database["public"]["Tables"]["contactos"]["Update"]) => {
    try {
      const contactoActualizado = await ContactosService.update(id, contacto)
      setContactos((prev) => prev.map((c) => (c.id === id ? contactoActualizado : c)))
      return contactoActualizado
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al actualizar contacto")
      throw err
    }
  }

  const deleteContacto = async (id: string) => {
    try {
      await ContactosService.delete(id)
      setContactos((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar contacto")
      throw err
    }
  }

  useEffect(() => {
    fetchContactos()
  }, [])

  return {
    contactos,
    loading,
    error,
    refetch: fetchContactos,
    createContacto,
    updateContacto,
    deleteContacto,
  }
}
