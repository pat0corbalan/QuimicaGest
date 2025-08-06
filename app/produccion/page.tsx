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
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, Factory, Calendar, Trash2 } from "lucide-react"
import { ProtectedRoute } from "../components/protected-route"
import { ExportButton } from "../components/export-button"
import { exportProductionData } from "@/lib/export-utils"

interface MateriaPrima {
  id: string
  nombre: string
  cantidad: number
  unidad: string
  costo: number
}

interface LoteProduccion {
  id: string
  producto: string
  cantidadProducida: number
  unidad: string
  fechaProduccion: string
  fechaVencimiento: string
  materiasPrimas: MateriaPrima[]
  costoTotal: number
  estado: "planificado" | "en_proceso" | "completado"
  observaciones?: string
}

export default function Produccion() {
  const [lotes, setLotes] = useState<LoteProduccion[]>([
    {
      id: "1",
      producto: "Detergente Líquido 5L",
      cantidadProducida: 100,
      unidad: "unidades",
      fechaProduccion: "2024-01-15",
      fechaVencimiento: "2026-01-15",
      materiasPrimas: [
        { id: "1", nombre: "Tensioactivo", cantidad: 25, unidad: "kg", costo: 15000 },
        { id: "2", nombre: "Agua destilada", cantidad: 400, unidad: "L", costo: 2000 },
        { id: "3", nombre: "Fragancia", cantidad: 2, unidad: "L", costo: 8000 },
      ],
      costoTotal: 25000,
      estado: "planificado",
    },
    {
      id: "2",
      producto: "Desinfectante 1L",
      cantidadProducida: 200,
      unidad: "unidades",
      fechaProduccion: "2024-01-12",
      fechaVencimiento: "2025-01-12",
      materiasPrimas: [
        { id: "1", nombre: "Alcohol etílico", cantidad: 150, unidad: "L", costo: 18000 },
        { id: "2", nombre: "Agua destilada", cantidad: 50, unidad: "L", costo: 250 },
        { id: "3", nombre: "Esencia", cantidad: 1, unidad: "L", costo: 3000 },
      ],
      costoTotal: 21250,
      estado: "completado",
    },
  ])

  const [nuevoLote, setNuevoLote] = useState<Partial<LoteProduccion>>({
    materiasPrimas: [],
  })
  const [dialogAbierto, setDialogAbierto] = useState(false)

  const materiasPrimasDisponibles = [
    { nombre: "Tensioactivo", unidad: "kg", costoUnitario: 600 },
    { nombre: "Alcohol etílico", unidad: "L", costoUnitario: 120 },
    { nombre: "Agua destilada", unidad: "L", costoUnitario: 5 },
    { nombre: "Fragancia", unidad: "L", costoUnitario: 4000 },
    { nombre: "Esencia", unidad: "L", costoUnitario: 3000 },
    { nombre: "Colorante", unidad: "ml", costoUnitario: 50 },
    { nombre: "Conservante", unidad: "g", costoUnitario: 80 },
  ]

  const productosDisponibles = [
    "Detergente Líquido 5L",
    "Desinfectante 1L",
    "Limpiador Multiuso 500ml",
    "Suavizante 2L",
    "Jabón Líquido 1L",
  ]

  const agregarMateriaPrima = () => {
    if (!nuevoLote.materiasPrimas) {
      setNuevoLote({ ...nuevoLote, materiasPrimas: [] })
    }

    const nuevaMateria: MateriaPrima = {
      id: Date.now().toString(),
      nombre: "",
      cantidad: 0,
      unidad: "kg",
      costo: 0,
    }

    setNuevoLote({
      ...nuevoLote,
      materiasPrimas: [...(nuevoLote.materiasPrimas || []), nuevaMateria],
    })
  }

  const actualizarMateriaPrima = (id: string, campo: keyof MateriaPrima, valor: any) => {
    const materiasPrimas =
      nuevoLote.materiasPrimas?.map((mp) => {
        if (mp.id === id) {
          const materiaActualizada = { ...mp, [campo]: valor }

          // Calcular costo automáticamente
          if (campo === "nombre") {
            const materiaDisponible = materiasPrimasDisponibles.find((m) => m.nombre === valor)
            if (materiaDisponible) {
              materiaActualizada.unidad = materiaDisponible.unidad
              materiaActualizada.costo = materiaActualizada.cantidad * materiaDisponible.costoUnitario
            }
          } else if (campo === "cantidad") {
            const materiaDisponible = materiasPrimasDisponibles.find((m) => m.nombre === materiaActualizada.nombre)
            if (materiaDisponible) {
              materiaActualizada.costo = valor * materiaDisponible.costoUnitario
            }
          }

          return materiaActualizada
        }
        return mp
      }) || []

    const costoTotal = materiasPrimas.reduce((sum, mp) => sum + mp.costo, 0)

    setNuevoLote({
      ...nuevoLote,
      materiasPrimas,
      costoTotal,
    })
  }

  const eliminarMateriaPrima = (id: string) => {
    const materiasPrimas = nuevoLote.materiasPrimas?.filter((mp) => mp.id !== id) || []
    const costoTotal = materiasPrimas.reduce((sum, mp) => sum + mp.costo, 0)

    setNuevoLote({
      ...nuevoLote,
      materiasPrimas,
      costoTotal,
    })
  }

  const guardarLote = () => {
    if (!nuevoLote.producto || !nuevoLote.cantidadProducida || !nuevoLote.fechaProduccion) {
      return
    }

    const lote: LoteProduccion = {
      id: Date.now().toString(),
      producto: nuevoLote.producto,
      cantidadProducida: nuevoLote.cantidadProducida,
      unidad: nuevoLote.unidad || "unidades",
      fechaProduccion: nuevoLote.fechaProduccion,
      fechaVencimiento: nuevoLote.fechaVencimiento || "",
      materiasPrimas: nuevoLote.materiasPrimas || [],
      costoTotal: nuevoLote.costoTotal || 0,
      estado: "planificado",
      observaciones: nuevoLote.observaciones,
    }

    setLotes([...lotes, lote])
    setNuevoLote({ materiasPrimas: [] })
    setDialogAbierto(false)
  }

  const cambiarEstadoLote = (id: string, nuevoEstado: LoteProduccion["estado"]) => {
    setLotes(lotes.map((lote) => (lote.id === id ? { ...lote, estado: nuevoEstado } : lote)))
  }

  const getEstadoBadge = (estado: LoteProduccion["estado"]) => {
    switch (estado) {
      case "planificado":
        return <Badge variant="secondary">Planificado</Badge>
      case "en_proceso":
        return <Badge variant="default">En Proceso</Badge>
      case "completado":
        return <Badge variant="outline">Completado</Badge>
    }
  }

  const costoPorUnidad = (lote: LoteProduccion) => {
    return lote.cantidadProducida > 0 ? lote.costoTotal / lote.cantidadProducida : 0
  }

  return (
    <ProtectedRoute requiredPermissions={["produccion", "all"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Gestión de Producción</h1>
            <p className="text-muted-foreground">Planificación y registro de lotes de fabricación</p>
          </div>
          <div className="flex gap-2">
            <ExportButton data={lotes} exportFunction={exportProductionData} label="Exportar Producción" />
            <Button onClick={() => setDialogAbierto(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Lote
            </Button>
          </div>
        </div>

        <Tabs defaultValue="lotes" className="space-y-6">
          <TabsList>
            <TabsTrigger value="lotes">Lotes de Producción</TabsTrigger>
            <TabsTrigger value="planificacion">Planificación</TabsTrigger>
            <TabsTrigger value="materias">Materias Primas</TabsTrigger>
          </TabsList>

          <TabsContent value="lotes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Lotes de Producción</CardTitle>
                <CardDescription>Historial y estado de los lotes fabricados</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Cantidad</TableHead>
                      <TableHead>Fecha Producción</TableHead>
                      <TableHead>Vencimiento</TableHead>
                      <TableHead>Costo Total</TableHead>
                      <TableHead>Costo/Unidad</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lotes.map((lote) => (
                      <TableRow key={lote.id}>
                        <TableCell className="font-medium">{lote.producto}</TableCell>
                        <TableCell>
                          {lote.cantidadProducida} {lote.unidad}
                        </TableCell>
                        <TableCell>{lote.fechaProduccion}</TableCell>
                        <TableCell>{lote.fechaVencimiento}</TableCell>
                        <TableCell>${lote.costoTotal.toLocaleString()}</TableCell>
                        <TableCell>${costoPorUnidad(lote).toFixed(2)}</TableCell>
                        <TableCell>{getEstadoBadge(lote.estado)}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {lote.estado === "planificado" && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => cambiarEstadoLote(lote.id, "en_proceso")}
                              >
                                Iniciar
                              </Button>
                            )}
                            {lote.estado === "en_proceso" && (
                              <Button size="sm" onClick={() => cambiarEstadoLote(lote.id, "completado")}>
                                Completar
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="planificacion" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Próximas Producciones
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lotes
                    .filter((l) => l.estado === "planificado")
                    .map((lote) => (
                      <div key={lote.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{lote.producto}</h4>
                            <p className="text-sm text-muted-foreground">
                              {lote.cantidadProducida} {lote.unidad}
                            </p>
                            <p className="text-sm text-muted-foreground">Fecha: {lote.fechaProduccion}</p>
                          </div>
                          <Badge variant="secondary">Planificado</Badge>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Factory className="h-5 w-5" />
                    En Proceso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {lotes
                    .filter((l) => l.estado === "en_proceso")
                    .map((lote) => (
                      <div key={lote.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{lote.producto}</h4>
                            <p className="text-sm text-muted-foreground">
                              {lote.cantidadProducida} {lote.unidad}
                            </p>
                            <p className="text-sm text-muted-foreground">Iniciado: {lote.fechaProduccion}</p>
                          </div>
                          <Badge>En Proceso</Badge>
                        </div>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="materias" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Materias Primas Disponibles</CardTitle>
                <CardDescription>Catálogo de materias primas y sus costos</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Materia Prima</TableHead>
                      <TableHead>Unidad</TableHead>
                      <TableHead>Costo Unitario</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {materiasPrimasDisponibles.map((materia, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{materia.nombre}</TableCell>
                        <TableCell>{materia.unidad}</TableCell>
                        <TableCell>${materia.costoUnitario}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog para nuevo lote */}
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Nuevo Lote de Producción</DialogTitle>
              <DialogDescription>Registre un nuevo lote de fabricación con sus materias primas</DialogDescription>
            </DialogHeader>

            <div className="grid gap-6">
              {/* Información básica */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="producto">Producto</Label>
                  <Select
                    value={nuevoLote.producto || ""}
                    onValueChange={(value) => setNuevoLote({ ...nuevoLote, producto: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar producto" />
                    </SelectTrigger>
                    <SelectContent>
                      {productosDisponibles.map((producto) => (
                        <SelectItem key={producto} value={producto}>
                          {producto}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="cantidadProducida">Cantidad a Producir</Label>
                  <Input
                    id="cantidadProducida"
                    type="number"
                    value={nuevoLote.cantidadProducida || ""}
                    onChange={(e) =>
                      setNuevoLote({ ...nuevoLote, cantidadProducida: Number.parseInt(e.target.value) || 0 })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="unidad">Unidad</Label>
                  <Select
                    value={nuevoLote.unidad || "unidades"}
                    onValueChange={(value) => setNuevoLote({ ...nuevoLote, unidad: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unidades">Unidades</SelectItem>
                      <SelectItem value="litros">Litros</SelectItem>
                      <SelectItem value="kilogramos">Kilogramos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="fechaProduccion">Fecha de Producción</Label>
                  <Input
                    id="fechaProduccion"
                    type="date"
                    value={nuevoLote.fechaProduccion || ""}
                    onChange={(e) => setNuevoLote({ ...nuevoLote, fechaProduccion: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="fechaVencimiento">Fecha de Vencimiento</Label>
                  <Input
                    id="fechaVencimiento"
                    type="date"
                    value={nuevoLote.fechaVencimiento || ""}
                    onChange={(e) => setNuevoLote({ ...nuevoLote, fechaVencimiento: e.target.value })}
                  />
                </div>
              </div>

              {/* Materias primas */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Label className="text-base font-medium">Materias Primas</Label>
                    <p className="text-sm text-muted-foreground">Agregue las materias primas necesarias</p>
                  </div>
                  <Button type="button" variant="outline" onClick={agregarMateriaPrima}>
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Materia Prima
                  </Button>
                </div>

                {nuevoLote.materiasPrimas && nuevoLote.materiasPrimas.length > 0 ? (
                  <div className="space-y-4">
                    {nuevoLote.materiasPrimas.map((materia) => (
                      <div key={materia.id} className="grid grid-cols-5 gap-4 p-4 border rounded-lg">
                        <div>
                          <Label>Materia Prima</Label>
                          <Select
                            value={materia.nombre}
                            onValueChange={(value) => actualizarMateriaPrima(materia.id, "nombre", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Seleccionar" />
                            </SelectTrigger>
                            <SelectContent>
                              {materiasPrimasDisponibles.map((mp) => (
                                <SelectItem key={mp.nombre} value={mp.nombre}>
                                  {mp.nombre}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Cantidad</Label>
                          <Input
                            type="number"
                            value={materia.cantidad}
                            onChange={(e) =>
                              actualizarMateriaPrima(materia.id, "cantidad", Number.parseFloat(e.target.value) || 0)
                            }
                          />
                        </div>
                        <div>
                          <Label>Unidad</Label>
                          <Input value={materia.unidad} disabled />
                        </div>
                        <div>
                          <Label>Costo</Label>
                          <Input value={`$${materia.costo.toFixed(2)}`} disabled />
                        </div>
                        <div className="flex items-end">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => eliminarMateriaPrima(materia.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}

                    <div className="flex justify-end p-4 bg-muted rounded-lg">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Costo Total de Producción</p>
                        <p className="text-2xl font-bold">${(nuevoLote.costoTotal || 0).toLocaleString()}</p>
                        {nuevoLote.cantidadProducida && nuevoLote.cantidadProducida > 0 && (
                          <p className="text-sm text-muted-foreground">
                            Costo por unidad: ${((nuevoLote.costoTotal || 0) / nuevoLote.cantidadProducida).toFixed(2)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                    No hay materias primas agregadas. Haga clic en "Agregar Materia Prima" para comenzar.
                  </div>
                )}
              </div>

              {/* Observaciones */}
              <div>
                <Label htmlFor="observaciones">Observaciones</Label>
                <Textarea
                  id="observaciones"
                  value={nuevoLote.observaciones || ""}
                  onChange={(e) => setNuevoLote({ ...nuevoLote, observaciones: e.target.value })}
                  placeholder="Notas adicionales sobre el lote..."
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                  Cancelar
                </Button>
                <Button onClick={guardarLote}>
                  <Factory className="h-4 w-4 mr-2" />
                  Crear Lote
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </ProtectedRoute>
  )
}
