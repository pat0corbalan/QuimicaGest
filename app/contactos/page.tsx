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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Users, Building, Phone, Mail, Edit, Trash2, Search, DollarSign } from "lucide-react"
import { ProtectedRoute } from "../components/protected-route"
import { ExportButton } from "../components/export-button"
import { exportContactsData } from "@/lib/export-utils"

interface Contacto {
  id: string
  nombre: string
  tipo: "cliente" | "proveedor"
  tipoCliente?: "minorista" | "mayorista"
  cuitDni: string
  telefono: string
  email: string
  direccion: string
  saldoPendiente: number
  ultimaCompra?: string
  totalCompras: number
  observaciones?: string
}

export default function Contactos() {
  const [contactos, setContactos] = useState<Contacto[]>([
    {
      id: "1",
      nombre: "Supermercado Central",
      tipo: "cliente",
      tipoCliente: "mayorista",
      cuitDni: "30-12345678-9",
      telefono: "+54 11 1234-5678",
      email: "compras@supercentral.com",
      direccion: "Av. Principal 123, CABA",
      saldoPendiente: 15000,
      ultimaCompra: "2024-01-15",
      totalCompras: 250000,
    },
    {
      id: "2",
      nombre: "Farmacia San Juan",
      tipo: "cliente",
      tipoCliente: "minorista",
      cuitDni: "27-87654321-3",
      telefono: "+54 11 8765-4321",
      email: "farmacia@sanjuan.com",
      direccion: "San Juan 456, CABA",
      saldoPendiente: 0,
      ultimaCompra: "2024-01-13",
      totalCompras: 85000,
    },
    {
      id: "3",
      nombre: "Química Industrial SA",
      tipo: "proveedor",
      cuitDni: "30-11111111-1",
      telefono: "+54 11 1111-1111",
      email: "ventas@quimicaindustrial.com",
      direccion: "Zona Industrial, Tigre",
      saldoPendiente: -8000,
      totalCompras: 120000,
      observaciones: "Proveedor principal de tensioactivos",
    },
    {
      id: "4",
      nombre: "María González",
      tipo: "cliente",
      tipoCliente: "minorista",
      cuitDni: "27-22222222-2",
      telefono: "+54 11 2222-2222",
      email: "maria.gonzalez@email.com",
      direccion: "Rivadavia 789, CABA",
      saldoPendiente: 2500,
      ultimaCompra: "2024-01-10",
      totalCompras: 35000,
    },
  ])

  const [filtro, setFiltro] = useState("")
  const [tipoFiltro, setTipoFiltro] = useState("todos")
  const [contactoEditando, setContactoEditando] = useState<Contacto | null>(null)
  const [dialogAbierto, setDialogAbierto] = useState(false)

  const contactosFiltrados = contactos.filter((contacto) => {
    const coincideBusqueda =
      contacto.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
      contacto.email.toLowerCase().includes(filtro.toLowerCase()) ||
      contacto.cuitDni.includes(filtro)
    const coincideTipo = !tipoFiltro || contacto.tipo === tipoFiltro
    return coincideBusqueda && coincideTipo
  })

  const clientes = contactos.filter((c) => c.tipo === "cliente")
  const proveedores = contactos.filter((c) => c.tipo === "proveedor")
  const saldosPendientesClientes = clientes.reduce((sum, c) => sum + (c.saldoPendiente > 0 ? c.saldoPendiente : 0), 0)
  const saldosPendientesProveedores = proveedores.reduce(
    (sum, c) => sum + (c.saldoPendiente < 0 ? Math.abs(c.saldoPendiente) : 0),
    0,
  )

  const nuevoContacto = () => {
    setContactoEditando({
      id: "",
      nombre: "",
      tipo: "cliente",
      cuitDni: "",
      telefono: "",
      email: "",
      direccion: "",
      saldoPendiente: 0,
      totalCompras: 0,
    })
    setDialogAbierto(true)
  }

  const editarContacto = (contacto: Contacto) => {
    setContactoEditando(contacto)
    setDialogAbierto(true)
  }

  const guardarContacto = () => {
    if (!contactoEditando) return

    if (contactoEditando.id) {
      setContactos(contactos.map((c) => (c.id === contactoEditando.id ? contactoEditando : c)))
    } else {
      const nuevoId = Date.now().toString()
      setContactos([...contactos, { ...contactoEditando, id: nuevoId }])
    }

    setDialogAbierto(false)
    setContactoEditando(null)
  }

  const eliminarContacto = (id: string) => {
    setContactos(contactos.filter((c) => c.id !== id))
  }

  const getSaldoBadge = (saldo: number, tipo: "cliente" | "proveedor") => {
    if (saldo === 0) return <Badge variant="outline">Al día</Badge>
    if (tipo === "cliente" && saldo > 0) return <Badge variant="destructive">Debe ${saldo.toLocaleString()}</Badge>
    if (tipo === "proveedor" && saldo < 0)
      return <Badge variant="secondary">A pagar ${Math.abs(saldo).toLocaleString()}</Badge>
    return <Badge variant="outline">Al día</Badge>
  }

  return (
    <ProtectedRoute requiredPermissions={["contactos", "all"]}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Clientes y Proveedores</h1>
            <p className="text-muted-foreground">Gestión de contactos comerciales</p>
          </div>
          <div className="flex gap-2">
            <ExportButton data={contactos} exportFunction={exportContactsData} label="Exportar Contactos" />
            <Button onClick={nuevoContacto}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Contacto
            </Button>
          </div>
        </div>

        <Tabs defaultValue="todos" className="space-y-6">
          <TabsList>
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="clientes">Clientes</TabsTrigger>
            <TabsTrigger value="proveedores">Proveedores</TabsTrigger>
            <TabsTrigger value="cuentas">Cuentas Corrientes</TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="space-y-6">
            {/* Resumen */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Clientes</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{clientes.length}</div>
                  <p className="text-xs text-muted-foreground">
                    {clientes.filter((c) => c.tipoCliente === "mayorista").length} mayoristas
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Proveedores</CardTitle>
                  <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{proveedores.length}</div>
                  <p className="text-xs text-muted-foreground">Proveedores activos</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Por Cobrar</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">${saldosPendientesClientes.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Saldos pendientes clientes</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Por Pagar</CardTitle>
                  <DollarSign className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">${saldosPendientesProveedores.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Saldos pendientes proveedores</p>
                </CardContent>
              </Card>
            </div>

            {/* Filtros y búsqueda */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-4 items-end">
                  <div className="flex-1">
                    <Label htmlFor="busqueda">Buscar Contacto</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="busqueda"
                        placeholder="Buscar por nombre, email o CUIT..."
                        value={filtro}
                        onChange={(e) => setFiltro(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="tipoFiltro">Tipo</Label>
                    <Select value={tipoFiltro} onValueChange={setTipoFiltro}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Todos" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="cliente">Clientes</SelectItem>
                        <SelectItem value="proveedor">Proveedores</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabla de contactos */}
            <Card>
              <CardHeader>
                <CardTitle>Contactos</CardTitle>
                <CardDescription>
                  {contactosFiltrados.length} contacto{contactosFiltrados.length !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nombre</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>CUIT/DNI</TableHead>
                      <TableHead>Contacto</TableHead>
                      <TableHead>Saldo</TableHead>
                      <TableHead>Total Operaciones</TableHead>
                      <TableHead>Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contactosFiltrados.map((contacto) => (
                      <TableRow key={contacto.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{contacto.nombre}</div>
                            {contacto.tipoCliente && (
                              <Badge variant="outline" className="text-xs">
                                {contacto.tipoCliente}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={contacto.tipo === "cliente" ? "default" : "secondary"}>
                            {contacto.tipo === "cliente" ? "Cliente" : "Proveedor"}
                          </Badge>
                        </TableCell>
                        <TableCell>{contacto.cuitDni}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {contacto.telefono}
                            </div>
                            <div className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {contacto.email}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{getSaldoBadge(contacto.saldoPendiente, contacto.tipo)}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">${contacto.totalCompras.toLocaleString()}</div>
                            {contacto.ultimaCompra && (
                              <div className="text-xs text-muted-foreground">Última: {contacto.ultimaCompra}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" onClick={() => editarContacto(contacto)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => eliminarContacto(contacto.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clientes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Clientes</CardTitle>
                <CardDescription>Gestión de clientes minoristas y mayoristas</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Contacto</TableHead>
                      <TableHead>Saldo Pendiente</TableHead>
                      <TableHead>Total Compras</TableHead>
                      <TableHead>Última Compra</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {clientes.map((cliente) => (
                      <TableRow key={cliente.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{cliente.nombre}</div>
                            <div className="text-sm text-muted-foreground">{cliente.cuitDni}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={cliente.tipoCliente === "mayorista" ? "default" : "secondary"}>
                            {cliente.tipoCliente}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{cliente.telefono}</div>
                            <div className="text-muted-foreground">{cliente.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {cliente.saldoPendiente > 0 ? (
                            <span className="text-red-600 font-medium">${cliente.saldoPendiente.toLocaleString()}</span>
                          ) : (
                            <span className="text-green-600">Al día</span>
                          )}
                        </TableCell>
                        <TableCell className="font-medium">${cliente.totalCompras.toLocaleString()}</TableCell>
                        <TableCell>{cliente.ultimaCompra}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="proveedores" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Proveedores</CardTitle>
                <CardDescription>Gestión de proveedores de materias primas</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Proveedor</TableHead>
                      <TableHead>Contacto</TableHead>
                      <TableHead>Saldo Pendiente</TableHead>
                      <TableHead>Total Compras</TableHead>
                      <TableHead>Observaciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {proveedores.map((proveedor) => (
                      <TableRow key={proveedor.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{proveedor.nombre}</div>
                            <div className="text-sm text-muted-foreground">{proveedor.cuitDni}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{proveedor.telefono}</div>
                            <div className="text-muted-foreground">{proveedor.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {proveedor.saldoPendiente < 0 ? (
                            <span className="text-red-600 font-medium">
                              Debo ${Math.abs(proveedor.saldoPendiente).toLocaleString()}
                            </span>
                          ) : (
                            <span className="text-green-600">Al día</span>
                          )}
                        </TableCell>
                        <TableCell className="font-medium">${proveedor.totalCompras.toLocaleString()}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{proveedor.observaciones}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cuentas" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-600">Cuentas por Cobrar</CardTitle>
                  <CardDescription>Saldos pendientes de clientes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clientes
                      .filter((c) => c.saldoPendiente > 0)
                      .map((cliente) => (
                        <div key={cliente.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{cliente.nombre}</div>
                            <div className="text-sm text-muted-foreground">Última compra: {cliente.ultimaCompra}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-green-600">${cliente.saldoPendiente.toLocaleString()}</div>
                            <Button size="sm" variant="outline">
                              Cobrar
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">Cuentas por Pagar</CardTitle>
                  <CardDescription>Saldos pendientes a proveedores</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {proveedores
                      .filter((p) => p.saldoPendiente < 0)
                      .map((proveedor) => (
                        <div key={proveedor.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <div className="font-medium">{proveedor.nombre}</div>
                            <div className="text-sm text-muted-foreground">{proveedor.observaciones}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-red-600">
                              ${Math.abs(proveedor.saldoPendiente).toLocaleString()}
                            </div>
                            <Button size="sm" variant="outline">
                              Pagar
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Dialog para editar/crear contacto */}
        <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{contactoEditando?.id ? "Editar Contacto" : "Nuevo Contacto"}</DialogTitle>
              <DialogDescription>Complete la información del contacto</DialogDescription>
            </DialogHeader>

            {contactoEditando && (
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nombre">Nombre / Razón Social</Label>
                    <Input
                      id="nombre"
                      value={contactoEditando.nombre}
                      onChange={(e) => setContactoEditando({ ...contactoEditando, nombre: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="tipo">Tipo</Label>
                    <Select
                      value={contactoEditando.tipo}
                      onValueChange={(value: "cliente" | "proveedor") =>
                        setContactoEditando({ ...contactoEditando, tipo: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cliente">Cliente</SelectItem>
                        <SelectItem value="proveedor">Proveedor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {contactoEditando.tipo === "cliente" && (
                  <div>
                    <Label htmlFor="tipoCliente">Tipo de Cliente</Label>
                    <Select
                      value={contactoEditando.tipoCliente || ""}
                      onValueChange={(value: "minorista" | "mayorista") =>
                        setContactoEditando({ ...contactoEditando, tipoCliente: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minorista">Minorista</SelectItem>
                        <SelectItem value="mayorista">Mayorista</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cuitDni">CUIT / DNI</Label>
                    <Input
                      id="cuitDni"
                      value={contactoEditando.cuitDni}
                      onChange={(e) => setContactoEditando({ ...contactoEditando, cuitDni: e.target.value })}
                      placeholder="20-12345678-9"
                    />
                  </div>
                  <div>
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input
                      id="telefono"
                      value={contactoEditando.telefono}
                      onChange={(e) => setContactoEditando({ ...contactoEditando, telefono: e.target.value })}
                      placeholder="+54 11 1234-5678"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactoEditando.email}
                    onChange={(e) => setContactoEditando({ ...contactoEditando, email: e.target.value })}
                    placeholder="contacto@empresa.com"
                  />
                </div>

                <div>
                  <Label htmlFor="direccion">Dirección</Label>
                  <Input
                    id="direccion"
                    value={contactoEditando.direccion}
                    onChange={(e) => setContactoEditando({ ...contactoEditando, direccion: e.target.value })}
                    placeholder="Dirección completa"
                  />
                </div>

                <div>
                  <Label htmlFor="observaciones">Observaciones</Label>
                  <Textarea
                    id="observaciones"
                    value={contactoEditando.observaciones || ""}
                    onChange={(e) => setContactoEditando({ ...contactoEditando, observaciones: e.target.value })}
                    placeholder="Notas adicionales..."
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setDialogAbierto(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={guardarContacto}>
                    {contactoEditando.id ? "Guardar Cambios" : "Crear Contacto"}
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
