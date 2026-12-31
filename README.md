# FAVO · Mi marca

App para llevar la marca personal de Fabian (@fabianncm): qué historias subir cada día, los guiones de reels, lo que ya se publicó y las ideas sueltas. Se instala en el celular como una app (PWA) y funciona sin conexión.

## Secciones

| Pestaña | Para qué sirve |
|---|---|
| **Hoy** | Las 2 secuencias de historias del día. Tildás cada historia a medida que la armás, marcás la secuencia como subida y ves el próximo guion para grabar. |
| **Semana** | El plan de lunes a domingo, con las reglas para subir las historias. |
| **Guiones** | Los guiones de reels de marca personal, con su estado (por grabar → grabado → editado → publicado), notas de producción y tus notas. |
| **Subido** | Registro de lo que ya se publicó, con el conteo del mes. |
| **Ideas** | Ideas rápidas, casos de éxito para usar como prueba y respaldo de los datos. |

## Cómo se edita

- **Contenido base** (semana de historias, guiones, casos, publicaciones ya hechas): está en `src/data/*.json`. Se edita desde el chat con Claude, que hace el commit; al subir a `main`, GitHub publica la app sola en unos 2 minutos.
- **Lo que marcás en el celu** (progreso del día, estados de guiones, notas, ideas, publicaciones nuevas): se guarda en el dispositivo. Desde *Ideas → Respaldo* podés bajarlo o pasarlo a otro celular.

## Instalarla en el celular

1. Abrí el link de la app en Safari (iPhone) o Chrome (Android).
2. iPhone: Compartir → *Agregar a inicio*. Android: menú ⋮ → *Instalar app*.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # build de producción en dist/
```

Stack: React 19 + TypeScript + Vite + vite-plugin-pwa. Deploy: GitHub Pages con el workflow de `.github/workflows/deploy.yml`.
