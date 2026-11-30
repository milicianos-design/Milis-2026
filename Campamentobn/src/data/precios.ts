/**
 * Precios del Campamento Nacional 2027 según la ciudad desde donde viaja cada persona.
 *
 * Se paga en dos cuotas: la 1ª es el costo base y la 2ª el costo adicional, que cambia según la salida.
 * El precio que se muestra es el total (la suma de las dos). Para cambiar un precio o sumar una ciudad
 * se toca solo esta lista.
 */

export interface Origen {
  /** Valor guardado en la lista desplegable. */
  id: string;
  /** Como aparece en "¿Desde dónde viajás?". */
  nombre: string;
  /** Código de 3 letras del "pasaje" (aeropuerto más cercano). */
  codigo: string;
  /** 1ª cuota. */
  base: number;
  /** 2ª cuota. */
  adicional: number;
}

/** Ciudades de salida, en orden alfabético. */
export const ORIGENES: Origen[] = [
  { id: 'buenos-aires', nombre: 'Buenos Aires', codigo: 'BUE', base: 230_000, adicional: 300_000 },
  { id: 'catamarca', nombre: 'Catamarca', codigo: 'CTC', base: 230_000, adicional: 315_000 },
  { id: 'chaco', nombre: 'Chaco', codigo: 'RES', base: 230_000, adicional: 288_000 },
  { id: 'cordoba', nombre: 'Córdoba', codigo: 'CBA', base: 230_000, adicional: 315_000 },
  { id: 'jujuy', nombre: 'Jujuy', codigo: 'JUJ', base: 230_000, adicional: 288_000 },
  { id: 'mar-del-plata', nombre: 'Mar del Plata', codigo: 'MDQ', base: 230_000, adicional: 288_000 },
  { id: 'mendoza', nombre: 'Mendoza', codigo: 'MDZ', base: 230_000, adicional: 420_000 },
  { id: 'rosario', nombre: 'Rosario', codigo: 'ROS', base: 230_000, adicional: 315_000 },
  { id: 'salta', nombre: 'Salta', codigo: 'SLA', base: 230_000, adicional: 288_000 },
  { id: 'san-francisco', nombre: 'San Francisco (Córdoba)', codigo: 'SFC', base: 230_000, adicional: 315_000 },
  { id: 'san-juan', nombre: 'San Juan', codigo: 'UAQ', base: 230_000, adicional: 375_000 },
  { id: 'tucuman', nombre: 'Tucumán', codigo: 'TUC', base: 230_000, adicional: 300_000 },
];

/** Opción aparte, al final de la lista. */
export const MILICIANOS: Origen = {
  id: 'milicianos', nombre: 'Milicianos (ambos campamentos)', codigo: 'MIL', base: 184_800, adicional: 277_200,
};

export function buscarOrigen(id: string | null): Origen | null {
  return [...ORIGENES, MILICIANOS].find((origen) => origen.id === id) ?? null;
}

const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

/** 530000 → "$530.000". */
export function formatoPesos(monto: number): string {
  return pesos.format(monto).replace(/\s/g, '');
}
