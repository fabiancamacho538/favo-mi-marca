export type TipoSecuencia = 'VENTA' | 'VALOR' | 'CONEXIÓN' | 'MARCA PERSONAL'

export interface Historia {
  visual: string
  texto: string
  sticker: string
}

export interface Secuencia {
  id: string
  titulo: string
  tipo: TipoSecuencia
  estructura: string
  historias: Historia[]
}

export interface Dia {
  id: string // lunes, martes, miercoles…
  dia: string
  enfoque: string
  secuencias: Secuencia[]
}

export const ESTADOS = ['Por grabar', 'Grabado', 'Editado', 'Publicado'] as const
export type Estado = (typeof ESTADOS)[number]

export interface Guion {
  id: string
  titulo: string
  duracion: string
  guion: string[]
  produccion: string
  estado: Estado
}

export const TIPOS_PUBLICACION = ['Reel', 'Carrusel', 'Historias', 'Video pautado'] as const
export type TipoPublicacion = (typeof TIPOS_PUBLICACION)[number]

export interface Publicado {
  id: string
  fecha: string // AAAA-MM-DD
  tipo: TipoPublicacion | string
  titulo: string
  link: string
  notas: string
  propio?: boolean // cargado desde la app (se puede borrar)
}

export interface Caso {
  id: string
  nombre: string
  resultado: string
  detalle: string
}

export interface Idea {
  id: string
  texto: string
  tipo: string
  fecha: string
}
