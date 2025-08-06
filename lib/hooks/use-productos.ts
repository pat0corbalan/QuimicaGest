"use client"

import { useState, useEffect } from "react"
import { ProductosService } from "../services/productos"
import type { Database } from "../database.types"

type Producto = Database["public"]["Tables"]["productos"]["Row"]

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProductos = async () => {
    try {
      setLoading(true)
      const data = await ProductosService.getAll()
      setProductos(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setLoading(false)
    }
  }

  const createProducto = async (producto: Database["public"]["Tables"]["productos"]["Insert"]) => {
    try {
      const nuevoProducto = await ProductosService.create(producto)
      setProductos((prev) => [...prev, nuevoProducto])
      return nuevoProducto
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear producto")
      throw err
    }
  }

  const updateProducto = async (id: string, producto: Database["public"]["Tables"]["productos"]["Update"]) => {
    try {
      const productoActualizado = await ProductosService.update(id, producto)
      setProductos((prev) => prev.map((p) => (p.id === id ? productoActualizado : p)))
      return productoActualizado
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al actualizar producto")
      throw err
    }
  }

  const deleteProducto = async (id: string) => {
    try {
      await ProductosService.delete(id)
      setProductos((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar producto")
      throw err
    }
  }

  useEffect(() => {
    fetchProductos()
  }, [])

  return {
    productos,
    loading,
    error,
    refetch: fetchProductos,
    createProducto,
    updateProducto,
    deleteProducto,
  }
}
