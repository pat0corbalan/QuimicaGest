"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, FileText, Package, Factory, BarChart3, Users, Settings, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { ProtectedRoute } from "./protected-route"
import { UserMenu } from "./user-menu"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Facturación", href: "/facturacion", icon: FileText },
  { name: "Stock", href: "/stock", icon: Package },
  { name: "Producción", href: "/produccion", icon: Factory },
  { name: "Contabilidad", href: "/contabilidad", icon: BarChart3 },
  { name: "Clientes/Proveedores", href: "/contactos", icon: Users },
  { name: "Configuración", href: "/configuracion", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <ProtectedRoute>
      <div
        className={cn(
          "bg-white border-r border-gray-200 flex flex-col transition-all duration-300",
          collapsed ? "w-16" : "w-64",
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {!collapsed && (
              <div>
                <h1 className="text-lg font-bold text-gray-900">QuímicaGest</h1>
                <p className="text-sm text-gray-500">Sistema de Gestión</p>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={() => setCollapsed(!collapsed)} className="ml-auto">
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn("w-full justify-start", collapsed && "px-2")}
                >
                  <item.icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
                  {!collapsed && item.name}
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Footer with User Menu */}
        <div className="p-4 border-t border-gray-200">
          {!collapsed ? (
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500">© 2024 QuímicaGest v1.0</div>
              <UserMenu />
            </div>
          ) : (
            <div className="flex justify-center">
              <UserMenu />
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
