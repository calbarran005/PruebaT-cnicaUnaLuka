DROP TABLE IF EXISTS order_lines;
CREATE TABLE order_lines (
  id INTEGER PRIMARY KEY,
  vendedor TEXT, codigo TEXT, pedido TEXT, fecha TEXT NOT NULL, cliente TEXT,
  canal TEXT, estado TEXT NOT NULL, sku TEXT, producto TEXT, marca TEXT,
  categoria TEXT, cantidad REAL, precio_unit REAL, total_pen REAL,
  medio_pago TEXT, distrito TEXT
);
CREATE INDEX idx_lines_fecha ON order_lines (fecha);
CREATE INDEX idx_lines_pedido ON order_lines (pedido);

DROP TABLE IF EXISTS control_entries;
CREATE TABLE control_entries (
  id INTEGER PRIMARY KEY,
  mes TEXT NOT NULL, vendedor TEXT NOT NULL, fecha TEXT, dni TEXT,
  monto REAL, pedido TEXT, observacion TEXT
);
CREATE INDEX idx_control_pedido ON control_entries (pedido);

-- Los usuarios no se borran al reimportar.
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE, -- código de vendedor (acceso temporal)
  email TEXT UNIQUE,    -- cuenta de Google
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'viewer')),
  active INTEGER NOT NULL DEFAULT 1
);
