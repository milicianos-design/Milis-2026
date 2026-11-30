/**
 * Precios del Campamento Nacional 2027 según desde dónde viaja cada persona.
 *
 * Se paga en dos cuotas: la 1ª es el costo base y la 2ª el costo adicional, que cambia según la ciudad
 * de salida. El precio que se muestra es el total (la suma de las dos).
 * Para cambiar un precio se toca solo la tabla SALIDAS.
 */

export interface Salida {
  /** Nombre de la salida (se muestra cuando una provincia usa el precio de otra). */
  nombre: string;
  /** 1ª cuota. */
  base: number;
  /** 2ª cuota. */
  adicional: number;
}

/** Tabla de precios por ciudad de salida. */
export const SALIDAS = {
  buenosAires: { nombre: 'Buenos Aires', base: 230_000, adicional: 300_000 },
  marDelPlata: { nombre: 'Mar del Plata', base: 230_000, adicional: 288_000 },
  tucuman: { nombre: 'Tucumán', base: 230_000, adicional: 300_000 },
  jujuy: { nombre: 'Jujuy', base: 230_000, adicional: 288_000 },
  chaco: { nombre: 'Chaco', base: 230_000, adicional: 288_000 },
  salta: { nombre: 'Salta', base: 230_000, adicional: 288_000 },
  catamarca: { nombre: 'Catamarca', base: 230_000, adicional: 315_000 },
  cordoba: { nombre: 'Córdoba', base: 230_000, adicional: 315_000 },
  sanFrancisco: { nombre: 'San Francisco', base: 230_000, adicional: 315_000 },
  mendoza: { nombre: 'Mendoza', base: 230_000, adicional: 420_000 },
  sanJuan: { nombre: 'San Juan', base: 230_000, adicional: 375_000 },
  rosario: { nombre: 'Rosario', base: 230_000, adicional: 315_000 },
  milicianos: { nombre: 'Milicianos (ambos campamentos)', base: 184_800, adicional: 277_200 },
} satisfies Record<string, Salida>;

export interface Origen {
  /** Valor guardado en el desplegable. */
  id: string;
  /** Como aparece en "¿Desde dónde viajás?". */
  nombre: string;
  /** Código de 3 letras del "pasaje" (aeropuerto más cercano). */
  codigo: string;
  /** De qué salida toma el precio. */
  salida: keyof typeof SALIDAS;
}

/**
 * Lo que se puede elegir en "¿Desde dónde viajás?", en orden alfabético. Las provincias que no tienen
 * precio propio usan el de la salida más cercana a su capital (medido en línea recta).
 */
export const ORIGENES: Origen[] = [
  { id: 'buenos-aires', nombre: 'Buenos Aires (CABA y provincia)', codigo: 'BUE', salida: 'buenosAires' },
  { id: 'catamarca', nombre: 'Catamarca', codigo: 'CTC', salida: 'catamarca' },
  { id: 'chaco', nombre: 'Chaco', codigo: 'RES', salida: 'chaco' },
  { id: 'chubut', nombre: 'Chubut', codigo: 'REL', salida: 'marDelPlata' },
  { id: 'cordoba', nombre: 'Córdoba', codigo: 'CBA', salida: 'cordoba' },
  { id: 'corrientes', nombre: 'Corrientes', codigo: 'CNQ', salida: 'chaco' },
  { id: 'entre-rios', nombre: 'Entre Ríos', codigo: 'PRA', salida: 'rosario' },
  { id: 'formosa', nombre: 'Formosa', codigo: 'FMA', salida: 'chaco' },
  { id: 'jujuy', nombre: 'Jujuy', codigo: 'JUJ', salida: 'jujuy' },
  { id: 'la-pampa', nombre: 'La Pampa', codigo: 'RSA', salida: 'rosario' },
  { id: 'la-rioja', nombre: 'La Rioja', codigo: 'IRJ', salida: 'catamarca' },
  { id: 'mar-del-plata', nombre: 'Mar del Plata', codigo: 'MDQ', salida: 'marDelPlata' },
  { id: 'mendoza', nombre: 'Mendoza', codigo: 'MDZ', salida: 'mendoza' },
  { id: 'misiones', nombre: 'Misiones', codigo: 'PSS', salida: 'chaco' },
  { id: 'neuquen', nombre: 'Neuquén', codigo: 'NQN', salida: 'mendoza' },
  { id: 'rio-negro', nombre: 'Río Negro', codigo: 'VDM', salida: 'marDelPlata' },
  { id: 'rosario', nombre: 'Rosario', codigo: 'ROS', salida: 'rosario' },
  { id: 'salta', nombre: 'Salta', codigo: 'SLA', salida: 'salta' },
  { id: 'san-francisco', nombre: 'San Francisco (Córdoba)', codigo: 'SFC', salida: 'sanFrancisco' },
  { id: 'san-juan', nombre: 'San Juan', codigo: 'UAQ', salida: 'sanJuan' },
  { id: 'san-luis', nombre: 'San Luis', codigo: 'LUQ', salida: 'mendoza' },
  { id: 'santa-cruz', nombre: 'Santa Cruz', codigo: 'RGL', salida: 'marDelPlata' },
  { id: 'santa-fe', nombre: 'Santa Fe (otras ciudades)', codigo: 'SFN', salida: 'sanFrancisco' },
  { id: 'santiago-del-estero', nombre: 'Santiago del Estero', codigo: 'SDE', salida: 'tucuman' },
  { id: 'tierra-del-fuego', nombre: 'Tierra del Fuego', codigo: 'USH', salida: 'marDelPlata' },
  { id: 'tucuman', nombre: 'Tucumán', codigo: 'TUC', salida: 'tucuman' },
];

/** Opción aparte, al final de la lista. */
export const MILICIANOS: Origen = { id: 'milicianos', nombre: 'Milicianos (ambos campamentos)', codigo: 'MIL', salida: 'milicianos' };

export function buscarOrigen(id: string | null): Origen | null {
  return [...ORIGENES, MILICIANOS].find((origen) => origen.id === id) ?? null;
}

const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

/** 530000 → "$ 530.000" (sin espacio: "$530.000"). */
export function formatoPesos(monto: number): string {
  return pesos.format(monto).replace(/\s/g, '');
}
