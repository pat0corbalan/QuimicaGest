# Sistema de Gestión Comercial - QuímicaGest

Sistema integral para gestión de química/fabricante de productos de limpieza con almacenamiento persistente en Supabase.

## 🚀 Características

- **Autenticación segura** con NextAuth.js
- **Base de datos PostgreSQL** con Supabase
- **Gestión completa de stock** con alertas automáticas
- **Facturación** para clientes minoristas y mayoristas
- **Control de producción** con materias primas
- **Contabilidad** con análisis de rentabilidad
- **Exportación de datos** en múltiples formatos
- **Interfaz responsive** con Tailwind CSS

## 📋 Requisitos Previos

- Node.js 18+ 
- Cuenta en Supabase
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
\`\`\`bash
git clone <repository-url>
cd sistema-gestion-quimica
\`\`\`

2. **Instalar dependencias**
\`\`\`bash
npm install
\`\`\`

3. **Configurar Supabase**
   - Crear un nuevo proyecto en [Supabase](https://supabase.com)
   - Ejecutar los scripts SQL en `scripts/create-tables.sql`
   - Ejecutar los datos de prueba en `scripts/seed-data.sql`

4. **Configurar variables de entorno**
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Completar las variables en `.env.local`:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anonima
SUPABASE_SERVICE_ROLE_KEY=tu_clave_de_servicio
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=tu_secreto_nextauth
\`\`\`

5. **Ejecutar el proyecto**
\`\`\`bash
npm run dev
\`\`\`

## 👥 Usuarios de Prueba

- **Administrador**: admin@quimicagest.com / admin123
- **Vendedor**: vendedor@quimicagest.com / vendedor123  
- **Operador**: operador@quimicagest.com / operador123

## 🗄️ Estructura de Base de Datos

### Tablas Principales

- **usuarios**: Gestión de usuarios y permisos
- **productos**: Inventario con precios y stock
- **contactos**: Clientes y proveedores
- **lotes_produccion**: Control de fabricación
- **materias_primas_lote**: Materias primas por lote
- **movimientos**: Historial de transacciones
- **facturas**: Facturación completa
- **productos_factura**: Detalle de productos facturados

## 🔧 Servicios Implementados

### ProductosService
- CRUD completo de productos
- Control de stock crítico
- Actualización automática de inventario

### ContactosService  
- Gestión de clientes y proveedores
- Control de saldos pendientes
- Filtrado por tipo de contacto

### LotesProduccionService
- Planificación de producción
- Gestión de materias primas
- Control de estados de lotes

### MovimientosService
- Registro de todas las transacciones
- Análisis de rentabilidad
- Reportes financieros

### FacturasService
- Facturación completa
- Numeración automática
- Integración con movimientos

## 🎯 Funcionalidades Principales

### 📦 Gestión de Stock
- Inventario en tiempo real
- Alertas de stock crítico
- Control de lotes y vencimientos
- Precios diferenciados por tipo de cliente

### 🧾 Facturación
- Facturas para minoristas y mayoristas
- Cálculo automático de impuestos
- Generación de comprobantes
- Integración con movimientos contables

### 🏭 Control de Producción
- Planificación de lotes
- Gestión de materias primas
- Cálculo de costos de producción
- Estados de producción

### 📊 Contabilidad
- Análisis de rentabilidad
- Reportes financieros
- Control de movimientos
- Exportación de datos

### 👥 Gestión de Contactos
- Clientes y proveedores
- Control de cuentas corrientes
- Historial de transacciones
- Datos fiscales completos

## 🔒 Seguridad

- Autenticación con NextAuth.js
- Control de acceso por roles
- Rutas protegidas
- Validación de permisos
- Sesiones seguras con JWT

## 📈 Exportación de Datos

- **Excel**: Formato completo con columnas ajustadas
- **CSV**: Compatible con hojas de cálculo
- **PDF**: Reportes simples
- Filtros aplicados mantenidos en exportación

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio con Vercel
2. Configurar variables de entorno
3. Desplegar automáticamente

### Docker
\`\`\`bash
docker build -t quimica-gest .
docker run -p 3000:3000 quimica-gest
\`\`\`

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🆘 Soporte

Para soporte técnico o consultas:
- Crear un issue en GitHub
- Contactar al equipo de desarrollo

---

**QuímicaGest** - Sistema de Gestión Comercial para la Industria Química
\`\`\`

He integrado completamente Supabase como base de datos persistente para el sistema de gestión comercial. Las principales mejoras incluyen:

## 🗄️ **Base de Datos PostgreSQL**

### Estructura Completa:
- **8 tablas principales** con relaciones bien definidas
- **Índices optimizados** para consultas rápidas
- **Triggers automáticos** para actualizar timestamps
- **Validaciones a nivel de base de datos**

### Tablas Implementadas:
- ✅ **usuarios** - Gestión de usuarios y permisos
- ✅ **productos** - Inventario completo con precios
- ✅ **contactos** - Clientes y proveedores
- ✅ **lotes_produccion** - Control de fabricación
- ✅ **materias_primas_lote** - Materias primas por lote
- ✅ **movimientos** - Historial de transacciones
- ✅ **facturas** - Facturación completa
- ✅ **productos_factura** - Detalle de productos facturados

## 🔧 **Servicios de Datos**

### Servicios Implementados:
- **ProductosService** - CRUD completo con control de stock
- **ContactosService** - Gestión de clientes y proveedores
- **LotesProduccionService** - Control de producción
- **MovimientosService** - Análisis financiero
- **FacturasService** - Facturación integrada

### Características:
- ✅ **Operaciones CRUD** completas
- ✅ **Validaciones de negocio**
- ✅ **Manejo de errores**
- ✅ **Consultas optimizadas**
- ✅ **Relaciones entre tablas**

## 🎣 **Hooks Personalizados**

### React Hooks:
- **useProductos** - Estado y operaciones de productos
- **useContactos** - Gestión de contactos
- **Carga automática** de datos
- **Estados de loading y error**
- **Operaciones optimistas**

## 🔄 **Integración Completa**

### Funcionalidades:
- **Datos persistentes** en PostgreSQL
- **Sincronización automática** entre componentes
- **Validaciones en tiempo real**
- **Notificaciones de éxito/error**
- **Exportación desde base de datos**

## 📊 **Scripts de Configuración**

### Incluidos:
- **create-tables.sql** - Estructura completa de BD
- **seed-data.sql** - Datos de prueba
- **Configuración de Supabase** paso a paso
- **Variables de entorno** documentadas

## 🚀 **Beneficios de la Integración**

### Ventajas:
- ✅ **Datos persistentes** entre sesiones
- ✅ **Escalabilidad** para múltiples usuarios
- ✅ **Backup automático** con Supabase
- ✅ **Consultas SQL optimizadas**
- ✅ **Relaciones de integridad** referencial
- ✅ **API REST automática** generada
- ✅ **Tiempo real** con subscripciones

El sistema ahora cuenta con una base de datos robusta y escalable, manteniendo toda la funcionalidad existente pero con persistencia real de datos.
