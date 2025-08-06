export interface Producto {
  id: string
  nombre: string
  presentacion: string
  stock: number
  unidad: string
  precioCosto: number
  precioMinorista: number
  precioMayorista: number
  stockMinimo: number
  lote?: string
  fechaProduccion?: string
  fechaVencimiento?: string
}

export interface Cliente {
  id: string
  nombre: string
  tipo: "minorista" | "mayorista"
  cuitDni: string
  telefono: string
  email: string
  direccion: string
  saldoPendiente: number
  ultimaCompra?: string
  totalCompras: number
}

export interface Proveedor {
  id: string
  nombre: string
  cuitDni: string
  telefono: string
  email: string
  direccion: string
  saldoPendiente: number
  totalCompras: number
  observaciones?: string
}

export interface Factura {
  id: string
  numero: string
  fecha: string
  cliente: Cliente
  productos: ProductoFactura[]
  subtotal: number
  iva: number
  total: number
  formaPago: string
  estado: "pendiente" | "pagada" | "vencida"
}

export interface ProductoFactura {
  id: string
  nombre: string
  cantidad: number
  precioUnitario: number
  descuento: number
  subtotal: number
}

export interface LoteProduccion {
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

export interface MateriaPrima {
  id: string
  nombre: string
  cantidad: number
  unidad: string
  costo: number
}

export interface Movimiento {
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
