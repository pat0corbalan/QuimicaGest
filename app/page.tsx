import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Package, AlertTriangle, DollarSign, Users, Factory, ShoppingCart } from "lucide-react"
import { ProtectedRoute } from "./components/protected-route"

export default function Dashboard() {
  const ventasHoy = 125000
  const stockCritico = [
    { producto: "Detergente Líquido 5L", stock: 5, minimo: 20 },
    { producto: "Desinfectante 1L", stock: 8, minimo: 15 },
    { producto: "Limpiador Multiuso 500ml", stock: 12, minimo: 25 },
  ]

  const proximaProduccion = [
    { producto: "Detergente en Polvo", fecha: "2024-01-15", cantidad: "500 kg" },
    { producto: "Suavizante", fecha: "2024-01-16", cantidad: "200 L" },
  ]

  return (
    <ProtectedRoute>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Panel de Control</h1>
          <p className="text-muted-foreground">Resumen general del sistema</p>
        </div>

        {/* Indicadores principales */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ventas Hoy</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${ventasHoy.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% vs ayer
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Productos en Stock</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">247</div>
              <p className="text-xs text-muted-foreground">
                <AlertTriangle className="inline h-3 w-3 mr-1 text-orange-500" />3 productos críticos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Clientes Activos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">+5 nuevos este mes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Producción Mensual</CardTitle>
              <Factory className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,450 L</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +8% vs mes anterior
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Stock Crítico */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Stock Crítico
              </CardTitle>
              <CardDescription>Productos que requieren reposición urgente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {stockCritico.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.producto}</p>
                    <p className="text-sm text-muted-foreground">
                      Stock actual: {item.stock} | Mínimo: {item.minimo}
                    </p>
                  </div>
                  <Badge variant="destructive">Crítico</Badge>
                </div>
              ))}
              <Button className="w-full bg-transparent" variant="outline">
                Ver Todo el Stock
              </Button>
            </CardContent>
          </Card>

          {/* Próxima Producción */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Factory className="h-5 w-5 text-blue-500" />
                Próxima Producción
              </CardTitle>
              <CardDescription>Lotes programados para los próximos días</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {proximaProduccion.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.producto}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.fecha} - {item.cantidad}
                    </p>
                  </div>
                  <Badge variant="secondary">Programado</Badge>
                </div>
              ))}
              <Button className="w-full bg-transparent" variant="outline">
                Ver Planificación
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Accesos rápidos */}
        <Card>
          <CardHeader>
            <CardTitle>Accesos Rápidos</CardTitle>
            <CardDescription>Funciones más utilizadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <Button className="h-20 flex flex-col gap-2 bg-transparent" variant="outline">
                <ShoppingCart className="h-6 w-6" />
                Nueva Factura
              </Button>
              <Button className="h-20 flex flex-col gap-2 bg-transparent" variant="outline">
                <Package className="h-6 w-6" />
                Agregar Producto
              </Button>
              <Button className="h-20 flex flex-col gap-2 bg-transparent" variant="outline">
                <Factory className="h-6 w-6" />
                Registrar Producción
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  )
}
