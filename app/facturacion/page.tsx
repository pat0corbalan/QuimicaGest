"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, Download, Mail, FileText } from "lucide-react"
import { ProtectedRoute } from "../components/protected-route"

interface ProductoFactura {
  id: string
  nombre: string
  cantidad: number
  precioUnitario: number
  descuento: number
  subtotal: number
}

export default function Facturacion() {
  const [tipoCliente, setTipoCliente] = useState<"minorista" | "mayorista">("minorista")
  const [productos, setProductos] = useState<ProductoFactura[]>([])
  const [formData, setFormData] = useState({
    cliente: "",
    cuitDni: "",
    direccion: "",
    formaPago: "",
    observaciones: "",
  })

  const productosDisponibles = [
    { id: "1", nombre: "Detergente Líquido 5L", precioMinorista: 2500, precioMayorista: 2200 },
    { id: "2", nombre: "Desinfectante 1L", precioMinorista: 800, precioMayorista: 700 },
    { id: "3", nombre: "Limpiador Multiuso 500ml", precioMinorista: 450, precioMayorista: 400 },
    { id: "4", nombre: "Suavizante 2L", precioMinorista: 1200, precioMayorista: 1050 },
  ]

  const agregarProducto = () => {
    const nuevoProducto: ProductoFactura = {
      id: Date.now().toString(),
      nombre: "",
      cantidad: 1,
      precioUnitario: 0,
      descuento: 0,
      subtotal: 0,
    }
    setProductos([...productos, nuevoProducto])
  }

  const eliminarProducto = (id: string) => {
    setProductos(productos.filter((p) => p.id !== id))
  }

  const actualizarProducto = (id: string, campo: keyof ProductoFactura, valor: any) => {
    setProductos(
      productos.map((p) => {
        if (p.id === id) {
          const productoActualizado = { ...p, [campo]: valor }
          if (campo === "cantidad" || campo === "precioUnitario" || campo === "descuento") {
            productoActualizado.subtotal =
              productoActualizado.cantidad *
              productoActualizado.precioUnitario *
              (1 - productoActualizado.descuento / 100)
          }
          return productoActualizado
        }
        return p
      }),
    )
  }

  const subtotal = productos.reduce((sum, p) => sum + p.subtotal, 0)
  const iva = subtotal * 0.21
  const total = subtotal + iva

  return (
    <ProtectedRoute requiredPermissions={["facturacion", "all"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Facturación</h1>
          <p className="text-muted-foreground">Crear y gestionar facturas de venta</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Formulario de factura */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nueva Factura</CardTitle>
                <CardDescription>Complete los datos del cliente y la venta</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Tipo de cliente */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="tipoCliente">Tipo de Cliente</Label>
                    <Select
                      value={tipoCliente}
                      onValueChange={(value: "minorista" | "mayorista") => setTipoCliente(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minorista">Minorista</SelectItem>
                        <SelectItem value="mayorista">Mayorista</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="formaPago">Forma de Pago</Label>
                    <Select
                      value={formData.formaPago}
                      onValueChange={(value) => setFormData({ ...formData, formaPago: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="efectivo">Efectivo</SelectItem>
                        <SelectItem value="transferencia">Transferencia</SelectItem>
                        <SelectItem value="cheque">Cheque</SelectItem>
                        <SelectItem value="cuenta_corriente">Cuenta Corriente</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Datos del cliente */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cliente">Cliente / Razón Social</Label>
                    <Input
                      id="cliente"
                      value={formData.cliente}
                      onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                      placeholder="Nombre del cliente"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cuitDni">CUIT / DNI</Label>
                    <Input
                      id="cuitDni"
                      value={formData.cuitDni}
                      onChange={(e) => setFormData({ ...formData, cuitDni: e.target.value })}
                      placeholder="20-12345678-9"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="direccion">Dirección</Label>
                  <Input
                    id="direccion"
                    value={formData.direccion}
                    onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                    placeholder="Dirección completa"
                  />
                </div>

                <div>
                  <Label htmlFor="observaciones">Observaciones</Label>
                  <Textarea
                    id="observaciones"
                    value={formData.observaciones}
                    onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                    placeholder="Observaciones adicionales"
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Productos */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Productos</CardTitle>
                    <CardDescription>Agregue los productos a facturar</CardDescription>
                  </div>
                  <Button onClick={agregarProducto} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Agregar Producto
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {productos.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No hay productos agregados. Haga clic en "Agregar Producto" para comenzar.
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Producto</TableHead>
                        <TableHead>Cantidad</TableHead>
                        <TableHead>Precio Unit.</TableHead>
                        <TableHead>Desc. %</TableHead>
                        <TableHead>Subtotal</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {productos.map((producto) => (
                        <TableRow key={producto.id}>
                          <TableCell>
                            <Select
                              value={producto.nombre}
                              onValueChange={(value) => {
                                const productoSeleccionado = productosDisponibles.find((p) => p.nombre === value)
                                if (productoSeleccionado) {
                                  const precio =
                                    tipoCliente === "minorista"
                                      ? productoSeleccionado.precioMinorista
                                      : productoSeleccionado.precioMayorista
                                  actualizarProducto(producto.id, "nombre", value)
                                  actualizarProducto(producto.id, "precioUnitario", precio)
                                }
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccionar producto" />
                              </SelectTrigger>
                              <SelectContent>
                                {productosDisponibles.map((p) => (
                                  <SelectItem key={p.id} value={p.nombre}>
                                    {p.nombre}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={producto.cantidad}
                              onChange={(e) =>
                                actualizarProducto(producto.id, "cantidad", Number.parseInt(e.target.value) || 0)
                              }
                              className="w-20"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={producto.precioUnitario}
                              onChange={(e) =>
                                actualizarProducto(
                                  producto.id,
                                  "precioUnitario",
                                  Number.parseFloat(e.target.value) || 0,
                                )
                              }
                              className="w-24"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={producto.descuento}
                              onChange={(e) =>
                                actualizarProducto(producto.id, "descuento", Number.parseFloat(e.target.value) || 0)
                              }
                              className="w-20"
                            />
                          </TableCell>
                          <TableCell>${producto.subtotal.toFixed(2)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" onClick={() => eliminarProducto(producto.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Resumen y acciones */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Resumen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>IVA (21%):</span>
                  <span>${iva.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>

                <div className="space-y-2 pt-4">
                  <Button className="w-full" disabled={productos.length === 0}>
                    <FileText className="h-4 w-4 mr-2" />
                    Generar Factura
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" disabled={productos.length === 0}>
                    <Download className="h-4 w-4 mr-2" />
                    Descargar PDF
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" disabled={productos.length === 0}>
                    <Mail className="h-4 w-4 mr-2" />
                    Enviar por Email
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Información</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Minorista</Badge>
                  <span>Precios con descuento estándar</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Mayorista</Badge>
                  <span>Precios preferenciales por volumen</span>
                </div>
                <p className="text-muted-foreground mt-4">
                  Los precios incluyen IVA. El descuento se aplica sobre el precio unitario antes de impuestos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
