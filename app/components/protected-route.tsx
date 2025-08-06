"use client"

import type React from "react"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredPermissions?: string[]
}

export function ProtectedRoute({ children, requiredPermissions = [] }: ProtectedRouteProps) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return // Still loading

    if (!session) {
      router.push("/auth/signin")
      return
    }

    // Check permissions
    if (requiredPermissions.length > 0) {
      const userPermissions = session.user.permissions || []
      const hasPermission =
        userPermissions.includes("all") ||
        requiredPermissions.some((permission) => userPermissions.includes(permission))

      if (!hasPermission) {
        router.push("/unauthorized")
        return
      }
    }
  }, [session, status, router, requiredPermissions])

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!session) {
    return null
  }

  return <>{children}</>
}
