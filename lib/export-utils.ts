import * as XLSX from "xlsx"

export interface ExportData {
  headers: string[]
  data: any[][]
  filename: string
}

export const exportToExcel = (exportData: ExportData) => {
  const wb = XLSX.utils.book_new()
  const ws = XLSX.utils.aoa_to_sheet([exportData.headers, ...exportData.data])

  // Ajustar ancho de columnas
  const colWidths = exportData.headers.map(() => ({ wch: 15 }))
  ws["!cols"] = colWidths

  XLSX.utils.book_append_sheet(wb, ws, "Datos")
  XLSX.writeFile(wb, `${exportData.filename}.xlsx`)
}

export const exportToCSV = (exportData: ExportData) => {
  const csvContent = [
    exportData.headers.join(","),
    ...exportData.data.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `${exportData.filename}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

export const exportToPDF = async (exportData: ExportData) => {
  // Simulación de exportación a PDF
  // En producción, usarías una librería como jsPDF o Puppeteer
  const content = [
    `Reporte: ${exportData.filename}`,
    `Fecha: ${new Date().toLocaleDateString()}`,
    "",
    exportData.headers.join(" | "),
    "-".repeat(exportData.headers.join(" | ").length),
    ...exportData.data.map((row) => row.join(" | ")),
  ].join("\n")

  const blob = new Blob([content], { type: "text/plain;charset=utf-8;" })
  const link = document.createElement("a")

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `${exportData.filename}.txt`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

// Funciones específicas para cada módulo
export const exportStockData = (productos: any[]) => {
  const headers = [
    "Producto",
    "Presentación",
    "Stock Actual",
    "Stock Mínimo",
    "Unidad",
    "Precio Costo",
    "Precio Minorista",
    "Precio Mayorista",
    "Lote",
    "Fecha Producción",
    "Fecha Vencimiento",
  ]

  const data = productos.map((producto) => [
    producto.nombre,
    producto.presentacion,
    producto.stock,
    producto.stockMinimo,
    producto.unidad,
    producto.precioCosto,
    producto.precioMinorista,
    producto.precioMayorista,
    producto.lote || "",
    producto.fechaProduccion || "",
    producto.fechaVencimiento || "",
  ])

  return { headers, data, filename: `stock_${new Date().toISOString().split("T")[0]}` }
}

export const exportSalesData = (ventas: any[]) => {
  const headers = [
    "Fecha",
    "Cliente",
    "Producto",
    "Cantidad",
    "Precio Unitario",
    "Descuento %",
    "Subtotal",
    "IVA",
    "Total",
  ]

  const data = ventas.map((venta) => [
    venta.fecha,
    venta.cliente,
    venta.producto,
    venta.cantidad,
    venta.precioUnitario,
    venta.descuento,
    venta.subtotal,
    venta.iva,
    venta.total,
  ])

  return { headers, data, filename: `ventas_${new Date().toISOString().split("T")[0]}` }
}

export const exportProductionData = (lotes: any[]) => {
  const headers = [
    "Producto",
    "Cantidad Producida",
    "Unidad",
    "Fecha Producción",
    "Fecha Vencimiento",
    "Costo Total",
    "Costo por Unidad",
    "Estado",
    "Observaciones",
  ]

  const data = lotes.map((lote) => [
    lote.producto,
    lote.cantidadProducida,
    lote.unidad,
    lote.fechaProduccion,
    lote.fechaVencimiento,
    lote.costoTotal,
    (lote.costoTotal / lote.cantidadProducida).toFixed(2),
    lote.estado,
    lote.observaciones || "",
  ])

  return { headers, data, filename: `produccion_${new Date().toISOString().split("T")[0]}` }
}

export const exportContactsData = (contactos: any[]) => {
  const headers = [
    "Nombre",
    "Tipo",
    "Tipo Cliente",
    "CUIT/DNI",
    "Teléfono",
    "Email",
    "Dirección",
    "Saldo Pendiente",
    "Total Operaciones",
    "Última Compra",
  ]

  const data = contactos.map((contacto) => [
    contacto.nombre,
    contacto.tipo,
    contacto.tipoCliente || "",
    contacto.cuitDni,
    contacto.telefono,
    contacto.email,
    contacto.direccion,
    contacto.saldoPendiente,
    contacto.totalCompras,
    contacto.ultimaCompra || "",
  ])

  return { headers, data, filename: `contactos_${new Date().toISOString().split("T")[0]}` }
}

export const exportMovementsData = (movimientos: any[]) => {
  const headers = [
    "Fecha",
    "Tipo",
    "Producto",
    "Cantidad",
    "Precio Unitario",
    "Total",
    "Cliente/Proveedor",
    "Observaciones",
  ]

  const data = movimientos.map((mov) => [
    mov.fecha,
    mov.tipo,
    mov.producto,
    mov.cantidad,
    mov.precioUnitario,
    mov.total,
    mov.cliente || "",
    mov.observaciones || "",
  ])

  return { headers, data, filename: `movimientos_${new Date().toISOString().split("T")[0]}` }
}
