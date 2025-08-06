"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AlertTriangle, Plus, Edit, Trash2, Search, Filter } from "lucide-react"
import { ProtectedRoute } from "../components/protected-route"
import { ExportButton } from "../components/export-button"
import { exportStockData } from "@/lib/export-utils"
import { useProductos } from "@/lib/hooks/use-productos"
import { toast } from "sonner"

export default function Stock() {
  const { productos, loading, error, createProducto, updateProducto, deleteProducto } = useProductos()
  const [filtro, setFiltro] = useState("")
  const [mostrarSoloCriticos, setMostrarSoloCriticos] = useState(false)
  const [productoEditando, setProductoEditando] = useState<any>(null)
  const [dialogAbierto, setDialogAbierto] = useState(false)

  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      producto.presentacion.toLowerCase().includes(filtro.toLowerCase())
    const esCritico = producto.stock <= producto.stock_minimo

    if (mostrarSoloCriticos) {
      return coincideBusqueda && esCritico
    }
    return coincideBusqueda
  })

  const getStockStatus = (producto: any) => {
    if (producto.stock === 0) return { status: "Sin Stock", variant: "destructive" as const }
    if (producto.stock <= producto.stock_minimo) return { status: "Crítico", variant: "destructive" as const }
    if (producto.stock <= producto.stock_minimo * 1.5) return { status: "Bajo", variant: "secondary" as const }
    return { status: "Normal", variant: "default" as const }
  }

  const nuevoProducto = () => {
    setProductoEditando({
      nombre: "",
      presentacion: "",
      stock: 0,
      unidad: "unidades",
      precio_costo: 0,
      precio_minorista: 0,
      precio_mayorista: 0,
      stock_minimo: 0,
    })
    setDialogAbierto(true)
  }

  const editarProducto = (producto: any) => {
    setProductoEditando(producto)
    setDialogAbierto(true)
  }

  const guardarProducto = async () => {
    if (!productoEditando) return

    try {
      if (productoEditando.id) {
        await updateProducto(productoEditando.id, productoEditando)
        toast.success("Producto actualizado correctamente")
      } else {
        await createProducto(productoEditando)
        toast.success("Producto creado correctamente")
      }
      setDialogAbierto(false)
      setProductoEditando(null)
    } catch (error) {
      toast.error("Error al guardar el producto")
    }
  }

  const eliminarProducto = async (id: string) => {
    try {
      await deleteProducto(id)
      toast.success("Producto eliminado correctamente")
    } catch (error) {
      toast.error("Error al eliminar el producto")
    }
  }

  const stockCritico = productos.filter((p) => p.stock <= p.stock_minimo).length

  if (loading) {
    return (
      <ProtectedRoute requiredPermissions={["stock", "all"]}>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      </ProtectedRoute>
    )
  }

  if (error) {
    return (
      <ProtectedRoute requiredPermissions={["stock", "all"]}>
        <div className="text-center text-red-600">Error: {error}</div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute requiredPermissions={["stock", "all"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Control de Stock</h1>
            <p className="text-muted-foreground">Gestión de inventario y productos</p>
          </div>
          <div className="flex gap-2">
            <ExportButton data={productos} exportFunction={exportStockData} label="Exportar Stock" />
            <Button onClick={nuevoProducto}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Producto
            </Button>
          </div>
        </div>

        {/* Alertas de stock crítico */}
        {stockCritico > 0 && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <span className="font-medium text-orange-800">
                  Atención: {stockCritico} producto{stockCritico > 1 ? "s" : ""} con stock crítico
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filtros y búsqueda */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Label htmlFor="busqueda">Buscar Producto</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="busqueda"
                    placeholder="Buscar por nombre o presentación..."
                    value={filtro}
                    onChange={(e) => setFiltro(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button
                variant={mostrarSoloCriticos ? "default" : "outline"}
                onClick={() => setMostrarSoloCriticos(!mostrarSoloCriticos)}
              >
                <Filter className="h-4 w-4 mr-2" />
                Solo Críticos
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tabla de productos */}
        <Card>
          <CardHeader>
            <CardTitle>Productos en Stock</CardTitle>
            <CardDescription>
              {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? "s" : ""}
              {mostrarSoloCriticos ? " con stock crítico" : ""}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>Presentación</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Precio Costo</TableHead>
                  <TableHead>P. Minorista</TableHead>
                  <TableHead>P. Mayorista</TableHead>
                  <TableHead>Lote</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productosFiltrados.map((producto) => {
                  const stockStatus = getStockStatus(producto)
                  return (
                    <TableRow key={producto.id}>
                      <TableCell className="font-medium">{producto.nombre}</TableCell>
                      <TableCell>{producto.presentacion}</TableCell>
                      <TableCell>
                        {producto.stock} {producto.unidad}
                        <div className="text-xs text-muted-foreground">Mín: {producto.stock_minimo}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={stockStatus.variant}>{stockStatus.status}</Badge>
                      </TableCell>
                      <TableCell>${producto.precio_costo}</TableCell>
                      <TableCell>${producto.precio_minorista}</TableCell>
                      <TableCell>${producto.precio_mayorista}</TableCell>
                      <TableCell>
                        {producto.lote && (
                          <div className="text-xs">
                            <div>{producto.lote}</div>
                            <div className="text-muted-foreground">Prod: {producto.fecha_produccion}</div>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        {producto.fecha_vencimiento && <div className="text-xs">{producto.fecha_vencimiento}</div>}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => editarProducto(producto)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => eliminarProducto(producto.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Dialog para editar/crear producto */}
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{productoEditando?.id ? "Editar Producto" : "Nuevo Producto"}</DialogTitle>
              <DialogDescription>Complete la información del producto</DialogDescription>
            </DialogHeader>

            {productoEditando && (
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombre">Nombre del Producto</Label>
                    <Input
                      id="nombre"
                      value={productoEditando.nombre}
                      onChange={(e) => setProductoEditando({ ...productoEditando, nombre: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="presentacion">Presentación</Label>
                    <Input
                      id="presentacion"
                      value={productoEditando.presentacion}
                      onChange={(e) => setProductoEditando({ ...productoEditando, presentacion: e.target.value })}
                      placeholder="ej: 5L, 1L, 500ml"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="stock">Stock Actual</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={productoEditando.stock}
                      onChange={(e) =>
                        setProductoEditando({ ...productoEditando, stock: Number.parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="stock_minimo">Stock Mínimo</Label>
                    <Input
                      id="stock_minimo"
                      type="number"
                      value={productoEditando.stock_minimo}
                      onChange={(e) =>
                        setProductoEditando({ ...productoEditando, stock_minimo: Number.parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="unidad">Unidad</Label>
                    <Select
                      value={productoEditando.unidad}
                      onValueChange={(value) => setProductoEditando({ ...productoEditando, unidad: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unidades">Unidades</SelectItem>
                        <SelectItem value="litros">Litros</SelectItem>
                        <SelectItem value="kilogramos">Kilogramos</SelectItem>
                        <SelectItem value="gramos">Gramos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="precio_costo">Precio de Costo</Label>
                    <Input
                      id="precio_costo"
                      type="number"
                      value={productoEditando.precio_costo}
                      onChange={(e) =>
                        setProductoEditando({
                          ...productoEditando,
                          precio_costo: Number.parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="precio_minorista">Precio Minorista</Label>
                    <Input
                      id="precio_minorista"
                      type="number"
                      value={productoEditando.precio_minorista}
                      onChange={(e) =>
                        setProductoEditando({
                          ...productoEditando,
                          precio_minorista: Number.parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="precio_mayorista">Precio Mayorista</Label>
                    <Input
                      id="precio_mayorista"
                      type="number"
                      value={productoEditando.precio_mayorista}
                      onChange={(e) =>
                        setProductoEditando({
                          ...productoEditando,
                          precio_mayorista: Number.parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="lote">Lote</Label>
                    <Input
                      id="lote"
                      value={productoEditando.lote || ""}
                      onChange={(e) => setProductoEditando({ ...productoEditando, lote: e.target.value })}
                      placeholder="ej: DL-2024-001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fecha_produccion">Fecha Producción</Label>
                    <Input
                      id="fecha_produccion"
                      type="date"
                      value={productoEditando.fecha_produccion || ""}
                      onChange={(e) => setProductoEditando({ ...productoEditando, fecha_produccion: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="fecha_vencimiento">Fecha Vencimiento</Label>
                    <Input
                      id="fecha_vencimiento"
                      type="date"
                      value={productoEditando.fecha_vencimiento || ""}
                      onChange={(e) => setProductoEditando({ ...productoEditando, fecha_vencimiento: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={guardarProducto}>
                    {productoEditando.id ? "Guardar Cambios" : "Crear Producto"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
