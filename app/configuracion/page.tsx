import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Building, FileText, Bell, Shield, Database, Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { ProtectedRoute } from "../components/protected-route"

export default function Configuracion() {
  return (
    <ProtectedRoute requiredPermissions={["all"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Configuración</h1>
          <p className="text-muted-foreground">Configuración general del sistema</p>
        </div>

        <Tabs defaultValue="empresa" className="space-y-6">
          <TabsList>
            <TabsTrigger value="empresa">Empresa</TabsTrigger>
            <TabsTrigger value="facturacion">Facturación</TabsTrigger>
            <TabsTrigger value="notificaciones">Notificaciones</TabsTrigger>
            <TabsTrigger value="usuarios">Usuarios</TabsTrigger>
            <TabsTrigger value="respaldos">Respaldos</TabsTrigger>
          </TabsList>

          <TabsContent value="empresa" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Información de la Empresa
                </CardTitle>
                <CardDescription>Datos básicos de su empresa química</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="razonSocial">Razón Social</Label>
                    <Input id="razonSocial" defaultValue="Química Industrial SRL" />
                  </div>
                  <div>
                    <Label htmlFor="nombreComercial">Nombre Comercial</Label>
                    <Input id="nombreComercial" defaultValue="QuímicaGest" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cuit">CUIT</Label>
                    <Input id="cuit" defaultValue="30-12345678-9" />
                  </div>
                  <div>
                    <Label htmlFor="condicionIva">Condición IVA</Label>
                    <Select defaultValue="responsable_inscripto">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="responsable_inscripto">Responsable Inscripto</SelectItem>
                        <SelectItem value="monotributo">Monotributo</SelectItem>
                        <SelectItem value="exento">Exento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="direccion">Dirección</Label>
                  <Input id="direccion" defaultValue="Av. Industrial 123, Zona Norte, Buenos Aires" />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="telefono">Teléfono</Label>
                    <Input id="telefono" defaultValue="+54 11 1234-5678" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="info@quimicagest.com" />
                  </div>
                  <div>
                    <Label htmlFor="web">Sitio Web</Label>
                    <Input id="web" defaultValue="www.quimicagest.com" />
                  </div>
                </div>

                <Separator />

                <div>
                  <Label htmlFor="logo">Logo de la Empresa</Label>
                  <div className="mt-2">
                    <Button variant="outline">Subir Logo</Button>
                    <p className="text-sm text-muted-foreground mt-1">Formato recomendado: PNG o JPG, máximo 2MB</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Guardar Cambios</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="facturacion" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Configuración de Facturación
                </CardTitle>
                <CardDescription>Configuración de comprobantes y numeración</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="puntoVenta">Punto de Venta</Label>
                    <Input id="puntoVenta" defaultValue="0001" />
                  </div>
                  <div>
                    <Label htmlFor="proximoNumero">Próximo Número</Label>
                    <Input id="proximoNumero" type="number" defaultValue="1001" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="tipoComprobante">Tipo de Comprobante por Defecto</Label>
                  <Select defaultValue="factura_a">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="factura_a">Factura A</SelectItem>
                      <SelectItem value="factura_b">Factura B</SelectItem>
                      <SelectItem value="factura_c">Factura C</SelectItem>
                      <SelectItem value="nota_credito">Nota de Crédito</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Configuración de Impresión</h4>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Imprimir automáticamente</Label>
                      <p className="text-sm text-muted-foreground">Imprimir facturas automáticamente al generarlas</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enviar por email automáticamente</Label>
                      <p className="text-sm text-muted-foreground">Enviar copia por email al cliente</p>
                    </div>
                    <Switch />
                  </div>

                  <div>
                    <Label htmlFor="impresora">Impresora por Defecto</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar impresora" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hp_laser">HP LaserJet Pro</SelectItem>
                        <SelectItem value="epson_matrix">Epson FX-890</SelectItem>
                        <SelectItem value="pdf">Guardar como PDF</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Términos y Condiciones</h4>
                  <div>
                    <Label htmlFor="terminos">Texto en Facturas</Label>
                    <textarea
                      id="terminos"
                      className="w-full p-3 border rounded-md"
                      rows={4}
                      defaultValue="Los productos químicos deben ser manipulados por personal capacitado. Garantía de 30 días por defectos de fabricación. Vencimiento de pago: 30 días."
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Guardar Configuración</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notificaciones" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notificaciones
                </CardTitle>
                <CardDescription>Configure las alertas y notificaciones del sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Alertas de Stock</h4>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificar stock bajo</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibir alertas cuando el stock esté por debajo del mínimo
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificar productos vencidos</Label>
                      <p className="text-sm text-muted-foreground">Alertas sobre productos próximos a vencer</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label htmlFor="diasVencimiento">Días de anticipación para vencimientos</Label>
                    <Input id="diasVencimiento" type="number" defaultValue="30" className="w-32" />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Notificaciones de Ventas</h4>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Resumen diario de ventas</Label>
                      <p className="text-sm text-muted-foreground">Recibir resumen de ventas al final del día</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificar pagos pendientes</Label>
                      <p className="text-sm text-muted-foreground">Alertas sobre facturas vencidas</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Configuración de Email</h4>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="emailNotif">Email para notificaciones</Label>
                      <Input id="emailNotif" type="email" defaultValue="admin@quimicagest.com" />
                    </div>
                    <div>
                      <Label htmlFor="horaResumen">Hora del resumen diario</Label>
                      <Input id="horaResumen" type="time" defaultValue="18:00" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Guardar Notificaciones</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usuarios" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Gestión de Usuarios
                </CardTitle>
                <CardDescription>Administrar usuarios y permisos del sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-medium">Usuarios del Sistema</h4>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Usuario
                  </Button>
                </div>

                <div className="border rounded-lg">
                  <table className="w-full">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left p-4">Usuario</th>
                        <th className="text-left p-4">Rol</th>
                        <th className="text-left p-4">Último Acceso</th>
                        <th className="text-left p-4">Estado</th>
                        <th className="text-left p-4">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="p-4">
                          <div>
                            <div className="font-medium">Administrador</div>
                            <div className="text-sm text-muted-foreground">admin@quimicagest.com</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge>Administrador</Badge>
                        </td>
                        <td className="p-4">Hoy, 14:30</td>
                        <td className="p-4">
                          <Badge variant="outline" className="text-green-600">
                            Activo
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-4">
                          <div>
                            <div className="font-medium">Juan Pérez</div>
                            <div className="text-sm text-muted-foreground">juan@quimicagest.com</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="secondary">Vendedor</Badge>
                        </td>
                        <td className="p-4">Ayer, 17:45</td>
                        <td className="p-4">
                          <Badge variant="outline" className="text-green-600">
                            Activo
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Configuración de Seguridad</h4>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Requerir cambio de contraseña</Label>
                      <p className="text-sm text-muted-foreground">Obligar cambio de contraseña cada 90 días</p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Bloquear después de intentos fallidos</Label>
                      <p className="text-sm text-muted-foreground">Bloquear cuenta después de 5 intentos fallidos</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label htmlFor="tiempoSesion">Tiempo de sesión (minutos)</Label>
                    <Input id="tiempoSesion" type="number" defaultValue="480" className="w-32" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Guardar Configuración</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="respaldos" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Respaldos y Mantenimiento
                </CardTitle>
                <CardDescription>Gestión de copias de seguridad y mantenimiento del sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="font-medium">Respaldos Automáticos</h4>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Respaldo automático diario</Label>
                      <p className="text-sm text-muted-foreground">Crear respaldo automático todos los días</p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div>
                    <Label htmlFor="horaRespaldo">Hora del respaldo</Label>
                    <Input id="horaRespaldo" type="time" defaultValue="02:00" className="w-32" />
                  </div>

                  <div>
                    <Label htmlFor="ubicacionRespaldo">Ubicación de respaldos</Label>
                    <div className="flex gap-2">
                      <Input id="ubicacionRespaldo" defaultValue="/respaldos/quimicagest/" className="flex-1" />
                      <Button variant="outline">Examinar</Button>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Respaldo Manual</h4>
                  <p className="text-sm text-muted-foreground">Crear un respaldo inmediato de todos los datos</p>

                  <div className="flex gap-2">
                    <Button>
                      <Database className="h-4 w-4 mr-2" />
                      Crear Respaldo Ahora
                    </Button>
                    <Button variant="outline">Restaurar desde Respaldo</Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Historial de Respaldos</h4>

                  <div className="border rounded-lg">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left p-4">Fecha</th>
                          <th className="text-left p-4">Tipo</th>
                          <th className="text-left p-4">Tamaño</th>
                          <th className="text-left p-4">Estado</th>
                          <th className="text-left p-4">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-4">2024-01-15 02:00</td>
                          <td className="p-4">Automático</td>
                          <td className="p-4">45.2 MB</td>
                          <td className="p-4">
                            <Badge variant="outline" className="text-green-600">
                              Exitoso
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Button variant="ghost" size="sm">
                              Descargar
                            </Button>
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">2024-01-14 02:00</td>
                          <td className="p-4">Automático</td>
                          <td className="p-4">44.8 MB</td>
                          <td className="p-4">
                            <Badge variant="outline" className="text-green-600">
                              Exitoso
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Button variant="ghost" size="sm">
                              Descargar
                            </Button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button>Guardar Configuración</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  )
}
