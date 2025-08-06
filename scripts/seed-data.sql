-- Insertar usuarios de prueba
INSERT INTO usuarios (email, nombre, rol, permisos) VALUES
('admin@quimicagest.com', 'Administrador', 'admin', ARRAY['all']),
('vendedor@quimicagest.com', 'Juan Pérez', 'vendedor', ARRAY['facturacion', 'stock', 'contactos']),
('operador@quimicagest.com', 'María González', 'operador', ARRAY['stock', 'produccion'])
ON CONFLICT (email) DO NOTHING;

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, presentacion, stock, unidad, precio_costo, precio_minorista, precio_mayorista, stock_minimo, lote, fecha_produccion, fecha_vencimiento) VALUES
('Detergente Líquido', '5L', 45, 'unidades', 1800, 2500, 2200, 20, 'DL-2024-001', '2024-01-10', '2026-01-10'),
('Desinfectante', '1L', 8, 'unidades', 500, 800, 700, 15, 'DS-2024-002', '2024-01-08', '2025-01-08'),
('Limpiador Multiuso', '500ml', 12, 'unidades', 280, 450, 400, 25, 'LM-2024-003', '2024-01-12', '2025-07-12'),
('Suavizante', '2L', 32, 'unidades', 800, 1200, 1050, 15, 'SV-2024-004', '2024-01-05', '2025-01-05');

-- Insertar contactos de ejemplo
INSERT INTO contactos (nombre, tipo, tipo_cliente, cuit_dni, telefono, email, direccion, saldo_pendiente, ultima_compra, total_compras) VALUES
('Supermercado Central', 'cliente', 'mayorista', '30-12345678-9', '+54 11 1234-5678', 'compras@supercentral.com', 'Av. Principal 123, CABA', 15000, '2024-01-15', 250000),
('Farmacia San Juan', 'cliente', 'minorista', '27-87654321-3', '+54 11 8765-4321', 'farmacia@sanjuan.com', 'San Juan 456, CABA', 0, '2024-01-13', 85000),
('Química Industrial SA', 'proveedor', NULL, '30-11111111-1', '+54 11 1111-1111', 'ventas@quimicaindustrial.com', 'Zona Industrial, Tigre', -8000, NULL, 120000),
('María González', 'cliente', 'minorista', '27-22222222-2', '+54 11 2222-2222', 'maria.gonzalez@email.com', 'Rivadavia 789, CABA', 2500, '2024-01-10', 35000);

-- Insertar lotes de producción de ejemplo
INSERT INTO lotes_produccion (producto, cantidad_producida, unidad, fecha_produccion, fecha_vencimiento, costo_total, estado, observaciones) VALUES
('Detergente Líquido 5L', 100, 'unidades', '2024-01-15', '2026-01-15', 25000, 'planificado', 'Lote para reposición de stock'),
('Desinfectante 1L', 200, 'unidades', '2024-01-12', '2025-01-12', 21250, 'completado', 'Producción completada exitosamente');

-- Insertar materias primas para los lotes
DO $$
DECLARE
    lote1_id UUID;
    lote2_id UUID;
BEGIN
    -- Obtener IDs de los lotes
    SELECT id INTO lote1_id FROM lotes_produccion WHERE producto = 'Detergente Líquido 5L' LIMIT 1;
    SELECT id INTO lote2_id FROM lotes_produccion WHERE producto = 'Desinfectante 1L' LIMIT 1;
    
    -- Materias primas para lote 1
    INSERT INTO materias_primas_lote (lote_id, nombre, cantidad, unidad, costo) VALUES
    (lote1_id, 'Tensioactivo', 25, 'kg', 15000),
    (lote1_id, 'Agua destilada', 400, 'L', 2000),
    (lote1_id, 'Fragancia', 2, 'L', 8000);
    
    -- Materias primas para lote 2
    INSERT INTO materias_primas_lote (lote_id, nombre, cantidad, unidad, costo) VALUES
    (lote2_id, 'Alcohol etílico', 150, 'L', 18000),
    (lote2_id, 'Agua destilada', 50, 'L', 250),
    (lote2_id, 'Esencia', 1, 'L', 3000);
END $$;

-- Insertar movimientos de ejemplo
DO $$
DECLARE
    cliente1_id UUID;
    cliente2_id UUID;
    proveedor1_id UUID;
BEGIN
    -- Obtener IDs de contactos
    SELECT id INTO cliente1_id FROM contactos WHERE nombre = 'Supermercado Central' LIMIT 1;
    SELECT id INTO cliente2_id FROM contactos WHERE nombre = 'Farmacia San Juan' LIMIT 1;
    SELECT id INTO proveedor1_id FROM contactos WHERE nombre = 'Química Industrial SA' LIMIT 1;
    
    -- Insertar movimientos
    INSERT INTO movimientos (fecha, tipo, producto, cantidad, precio_unitario, total, contacto_id, observaciones) VALUES
    ('2024-01-15', 'venta', 'Detergente Líquido 5L', 10, 2500, 25000, cliente1_id, 'Venta mayorista'),
    ('2024-01-14', 'produccion', 'Detergente Líquido 5L', 100, 1800, 180000, NULL, 'Lote DL-2024-001'),
    ('2024-01-13', 'venta', 'Desinfectante 1L', 25, 800, 20000, cliente2_id, 'Venta minorista'),
    ('2024-01-12', 'compra', 'Tensioactivo', 50, 600, 30000, proveedor1_id, 'Materia prima'),
    ('2024-01-11', 'perdida', 'Limpiador Multiuso 500ml', 5, 280, 1400, NULL, 'Envases dañados');
END $$;
