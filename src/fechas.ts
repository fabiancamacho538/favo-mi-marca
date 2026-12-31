const DIAS_ID = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

/** Fecha local AAAA-MM-DD (nunca toISOString, que usa UTC). */
export function hoyISO(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function diaId(d = new Date()): string {
  return DIAS_ID[d.getDay()]
}

export function fechaLarga(d = new Date()): string {
  return `${d.getDate()} de ${MESES[d.getMonth()]}`
}

export function fechaCorta(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return `${d} ${MESES[m - 1].slice(0, 3)} ${y}`
}

export function mesDe(iso: string): string {
  const [y, m] = iso.split('-').map(Number)
  if (!y || !m) return 'Sin fecha'
  return `${MESES[m - 1][0].toUpperCase()}${MESES[m - 1].slice(1)} ${y}`
}
