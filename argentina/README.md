# Guía de Argentina

App para aprender antes de llegar y consultar durante el viaje (11–25 de marzo de 2027): 39 animales, 12 lugares de Buenos Aires, píldoras de historia, juegos, vídeos y cuaderno. Funciona sin conexión, salvo los vídeos.

Comparte repositorio y herramientas con la app de Namibia, pero es independiente: otro enlace, otra instalación y otros datos guardados (`argentina-wildlife:`).

## Cómo funciona

Cada ficha empieza en gris, coge **color** cuando la reconocéis en una lección o un juego y se marca como **vista** cuando la encontráis de verdad.

Tres estilos, elegibles en Viaje: Explorador (por defecto, como la app de Namibia), Nórdico y Atlas. `?estilo=nordico` abre la app con uno concreto. El recorrido por la app está en `docs/ux.md`.

## Comandos

```bash
npm run dev:argentina   # desarrollo
npm run build           # Namibia en dist/, Argentina en dist/argentina/
npm test                # datos y lógica de las dos apps
npm run e2e:argentina   # recorre la app compilada en un móvil simulado
```

Añadid `?hoy=2027-03-23` antes de `#` para ver la app como se verá ese día. `SHOTS=carpeta` guarda capturas al pasar las pruebas.

## Dónde está cada cosa

| Qué cambiar | Archivo |
| --- | --- |
| Plan de cada día y alojamientos | `src/data/itinerary.ts` |
| Consejos, Plan B, bingo, maleta, diccionario | `src/data/trip.ts` |
| Pendientes antes de salir | `src/data/todos.ts` |
| Lugares de Buenos Aires | `src/data/places.ts` y su dibujo en `src/assets/places/` (se recortan de `art/plates/edificios-*.webp` con `tools/edificios.py`) |
| Colores y letra de cada estilo | `src/styles.css` (base y Nórdico), `src/themes.css` |
| Animales, píldoras, vídeos | `src/data/animals.ts`, `pills.ts`, `videos.ts` |
| Reglas de los juegos | `src/lib/engine.ts` |
| Fuentes y dudas | `docs/fuentes-animales.md`, `docs/fuentes-lugares.md`, `docs/fuentes-viaje.md` |
| Paisajes de cada etapa y mapa | `src/assets/scenes/` (los paisajes se generan con `tools/paisajes.py`; el mapa usa contornos de Natural Earth, de dominio público) |
| Paisajes pintados de fondo (estilo Explorador), adaptados con `tools/paisajes_pintados.py` | `art/plates/paisaje-*.webp` → `src/assets/scenes/*.webp` |
| Láminas originales y recortes guía. En la app van ampliados al doble y recortados con `tools/animales.py` | `art/` |

El repositorio es público: no guardéis localizadores, PIN, direcciones exactas ni teléfonos de particulares.
