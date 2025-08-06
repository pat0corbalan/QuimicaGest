"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Package, ShoppingCart, Factory, Filter } from "lucide-react"
import { ProtectedRoute } from "../components/protected-route"
import { ExportButton } from "../components/export-button"
import { exportMovementsData } from "@/lib/export-utils"

interface Movimiento {
  id: string
  fecha: string
  tipo: "venta" | "compra" | "produccion" | "ajuste" | "perdida"
  producto: string
  cantidad: number
  precioUnitario: number
  total: number
  cliente?: string
  observaciones?: string
}

export default function Contabilidad() {
  const [movimientos] = useState<Movimiento[]>([
    {
      id: "1",
      fecha: "2024-01-15",
      tipo: "venta",
      producto: "Detergente Líquido 5L",
      cantidad: 10,
      precioUnitario: 2500,
      total: 25000,
      cliente: "Supermercado Central",
    },
    {
      id: "2",
      fecha: "2024-01-14",
      tipo: "produccion",
      producto: "Detergente Líquido 5L",
      cantidad: 100,
      precioUnitario: 1800,
      total: 180000,
      observaciones: "Lote DL-2024-001",
    },
    {
      id: "3",
      fecha: "2024-01-13",
      tipo: "venta",
      producto: "Desinfectante 1L",
      cantidad: 25,
      precioUnitario: 800,
      total: 20000,
      cliente: "Farmacia San Juan",
    },
    {
      id: "4",
      fecha: "2024-01-12",
      tipo: "compra",
      producto: "Tensioactivo",
      cantidad: 50,
      precioUnitario: 600,
      total: 30000,
      observaciones: "Materia prima",
    },
    {
      id: "5",
      fecha: "2024-01-11",
      tipo: "perdida",
      producto: "Limpiador Multiuso 500ml",
      cantidad: 5,
      precioUnitario: 280,
      total: 1400,
      observaciones: "Envases dañados",
    },
  ])

  const [filtros, setFiltros] = useState({
    tipo: "all",
    producto: "",
    fechaDesde: "",
    fechaHasta: "",
  })

  const movimientosFiltrados = movimientos.filter((mov) => {
    if (filtros.tipo !== "all" && mov.tipo !== filtros.tipo) return false
    if (filtros.producto && !mov.producto.toLowerCase().includes(filtros.producto.toLowerCase())) return false
    if (filtros.fechaDesde && mov.fecha < filtros.fechaDesde) return false
    if (filtros.fechaHasta && mov.fecha > filtros.fechaHasta) return false
    return true
  })

  // Cálculos de resumen
  const ventasTotal = movimientos.filter((m) => m.tipo === "venta").reduce((sum, m) => sum + m.total, 0)

  const comprasTotal = movimientos.filter((m) => m.tipo === "compra").reduce((sum, m) => sum + m.total, 0)

  const produccionTotal = movimientos.filter((m) => m.tipo === "produccion").reduce((sum, m) => sum + m.total, 0)

  const perdidasTotal = movimientos.filter((m) => m.tipo === "perdida").reduce((sum, m) => sum + m.total, 0)

  const margenBruto = ventasTotal - comprasTotal - produccionTotal

  // Análisis por producto
  const analisisProductos = movimientos.reduce(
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

  const productosAnalisis = Object.values(analisisProductos)

  const getTipoIcon = (tipo: string) => {
    switch (tipo) {
      case "venta":
        return <ShoppingCart className="h-4 w-4" />
      case "compra":
        return <Package className="h-4 w-4" />
      case "produccion":
        return <Factory className="h-4 w-4" />
      case "ajuste":
        return <BarChart3 className="h-4 w-4" />
      case "perdida":
        return <TrendingDown className="h-4 w-4" />
      default:
        return <BarChart3 className="h-4 w-4" />
    }
  }

  const getTipoBadge = (tipo: string) => {
    switch (tipo) {
      case "venta":
        return <Badge className="bg-green-100 text-green-800">Venta</Badge>
      case "compra":
        return <Badge variant="secondary">Compra</Badge>
      case "produccion":
        return <Badge className="bg-blue-100 text-blue-800">Producción</Badge>
      case "ajuste":
        return <Badge variant="outline">Ajuste</Badge>
      case "perdida":
        return <Badge variant="destructive">Pérdida</Badge>
      default:
        return <Badge variant="outline">{tipo}</Badge>
    }
  }

  return (
    <ProtectedRoute requiredPermissions={["contabilidad", "all"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Contabilidad de Mercadería</h1>
            <p className="text-muted-foreground">Análisis financiero y control de movimientos</p>
          </div>
          <ExportButton data={movimientos} exportFunction={exportMovementsData} label="Exportar Movimientos" />
        </div>

        <Tabs defaultValue="resumen" className="space-y-6">
          <TabsList>
            <TabsTrigger value="resumen">Resumen</TabsTrigger>
            <TabsTrigger value="movimientos">Movimientos</TabsTrigger>
            <TabsTrigger value="productos">Análisis por Producto</TabsTrigger>
            <TabsTrigger value="reportes">Reportes</TabsTrigger>
          </TabsList>

          <TabsContent value="resumen" className="space-y-6">
            {/* Indicadores principales */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">${ventasTotal.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Ingresos por ventas</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Costos Totales</CardTitle>
                  <TrendingDown className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">
                    ${(comprasTotal + produccionTotal).toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">Compras + Producción</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Margen Bruto</CardTitle>
                  <DollarSign className="h-4 w-4 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">${margenBruto.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    {((margenBruto / ventasTotal) * 100).toFixed(1)}% de las ventas
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pérdidas</CardTitle>
                  <TrendingDown className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">${perdidasTotal.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Productos perdidos/dañados</p>
                </CardContent>
              </Card>
            </div>

            {/* Gráfico de movimientos recientes */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Movimientos por Tipo</CardTitle>
                  <CardDescription>Distribución de operaciones</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {["venta", "compra", "produccion", "perdida"].map((tipo) => {
                      const total = movimientos.filter((m) => m.tipo === tipo).reduce((sum, m) => sum + m.total, 0)
                      const porcentaje = (
                        (total / (ventasTotal + comprasTotal + produccionTotal + perdidasTotal)) *
                        100
                      ).toFixed(1)

                      return (
                        <div key={tipo} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {getTipoIcon(tipo)}
                            <span className="capitalize">{tipo}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">${total.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">{porcentaje}%</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Productos Más Vendidos</CardTitle>
                  <CardDescription>Por cantidad vendida</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {productosAnalisis
                      .sort((a, b) => b.cantidadVendida - a.cantidadVendida)
                      .slice(0, 5)
                      .map((producto, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{producto.producto}</div>
                            <div className="text-sm text-muted-foreground">{producto.cantidadVendida} unidades</div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">${producto.ventas.toLocaleString()}</div>
                            <div className="text-sm text-muted-foreground">
                              Margen: ${producto.margen.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="movimientos" className="space-y-6">
            {/* Filtros */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-4">
                  <div>
                    <Label htmlFor="tipoFiltro">Tipo de Movimiento</Label>
                    <Select value={filtros.tipo} onValueChange={(value) => setFiltros({ ...filtros, tipo: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Todos los tipos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos los tipos</SelectItem>
                        <SelectItem value="venta">Ventas</SelectItem>
                        <SelectItem value="compra">Compras</SelectItem>
                        <SelectItem value="produccion">Producción</SelectItem>
                        <SelectItem value="ajuste">Ajustes</SelectItem>
                        <SelectItem value="perdida">Pérdidas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="productoFiltro">Producto</Label>
                    <Input
                      id="productoFiltro"
                      placeholder="Buscar producto..."
                      value={filtros.producto}
                      onChange={(e) => setFiltros({ ...filtros, producto: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="fechaDesde">Fecha Desde</Label>
                    <Input
                      id="fechaDesde"
                      type="date"
                      value={filtros.fechaDesde}
                      onChange={(e) => setFiltros({ ...filtros, fechaDesde: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="fechaHasta">Fecha Hasta</Label>
                    <Input
                      id="fechaHasta"
                      type="date"
                      value={filtros.fechaHasta}
                      onChange={(e) => setFiltros({ ...filtros, fechaHasta: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabla de movimientos */}
            <Card>
              <CardHeader>
                <CardTitle>Historial de Movimientos</CardTitle>
                <CardDescription>
                  {movimientosFiltrados.length} movimiento{movimientosFiltrados.length !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Producto</TableHead>
                      <TableHead>Cantidad</TableHead>
                      <TableHead>Precio Unit.</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Cliente/Observaciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {movimientosFiltrados.map((movimiento) => (
                      <TableRow key={movimiento.id}>
                        <TableCell>{movimiento.fecha}</TableCell>
                        <TableCell>{getTipoBadge(movimiento.tipo)}</TableCell>
                        <TableCell className="font-medium">{movimiento.producto}</TableCell>
                        <TableCell>{movimiento.cantidad}</TableCell>
                        <TableCell>${movimiento.precioUnitario.toLocaleString()}</TableCell>
                        <TableCell className="font-medium">${movimiento.total.toLocaleString()}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {movimiento.cliente || movimiento.observaciones}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="productos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Análisis por Producto</CardTitle>
                <CardDescription>Rentabilidad y performance de cada producto</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Cantidad Vendida</TableHead>
                      <TableHead>Ventas Totales</TableHead>
                      <TableHead>Costos Totales</TableHead>
                      <TableHead>Margen</TableHead>
                      <TableHead>% Margen</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {productosAnalisis
                      .sort((a, b) => b.margen - a.margen)
                      .map((producto, index) => {
                        const porcentajeMargen =
                          producto.ventas > 0 ? ((producto.margen / producto.ventas) * 100).toFixed(1) : "0"
                        return (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{producto.producto}</TableCell>
                            <TableCell>{producto.cantidadVendida}</TableCell>
                            <TableCell className="text-green-600">${producto.ventas.toLocaleString()}</TableCell>
                            <TableCell className="text-red-600">${producto.costos.toLocaleString()}</TableCell>
                            <TableCell
                              className={
                                producto.margen >= 0 ? "text-green-600 font-medium" : "text-red-600 font-medium"
                              }
                            >
                              ${producto.margen.toLocaleString()}
                            </TableCell>
                            <TableCell className={producto.margen >= 0 ? "text-green-600" : "text-red-600"}>
                              {porcentajeMargen}%
                            </TableCell>
                          </TableRow>
                        )
                      })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reportes" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Generar Reportes</CardTitle>
                  <CardDescription>Exportar datos para análisis externo</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ExportButton
                    data={movimientos.filter((m) => m.tipo === "venta")}
                    exportFunction={exportMovementsData}
                    label="Reporte de Ventas"
                  />
                  <ExportButton
                    data={movimientos}
                    exportFunction={exportMovementsData}
                    label="Movimientos Detallados"
                  />
                  <ExportButton
                    data={productosAnalisis}
                    exportFunction={(data) => ({
                      headers: ["Producto", "Ventas", "Costos", "Margen", "% Margen"],
                      data: data.map((p) => [
                        p.producto,
                        p.ventas,
                        p.costos,
                        p.margen,
                        ((p.margen / p.ventas) * 100).toFixed(1),
                      ]),
                      filename: `analisis_rentabilidad_${new Date().toISOString().split("T")[0]}`,
                    })}
                    label="Análisis de Rentabilidad"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configuración de Reportes</CardTitle>
                  <CardDescription>Personalizar períodos y filtros</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="periodoReporte">Período</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar período" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mes_actual">Mes Actual</SelectItem>
                        <SelectItem value="mes_anterior">Mes Anterior</SelectItem>
                        <SelectItem value="trimestre">Último Trimestre</SelectItem>
                        <SelectItem value="año">Año Actual</SelectItem>
                        <SelectItem value="personalizado">Personalizado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="formatoReporte">Formato</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar formato" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Generar Reporte Personalizado</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  )
}
