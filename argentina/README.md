# Álbum Argentina

App para aprender antes de llegar y consultar durante el viaje (11–25 de marzo de 2027): 39 animales, píldoras de historia, juegos, vídeos y cuaderno. Funciona sin conexión, salvo los vídeos.

Comparte repositorio y herramientas con la app de Namibia, pero es independiente: otro enlace, otra instalación y otros datos guardados (`argentina-wildlife:`).

## Cómo funciona el álbum

Una figurita empieza en gris, coge **color** cuando la aprendéis (sobres y juegos) y se **pega** cuando veis el animal de verdad.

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
| Animales, píldoras, vídeos | `src/data/animals.ts`, `pills.ts`, `videos.ts` |
| Reglas de los juegos | `src/lib/engine.ts` |
| Fuentes y dudas | `docs/fuentes-animales.md`, `docs/fuentes-viaje.md` |
| Láminas originales | `art/` |

El repositorio es público: no guardéis localizadores, PIN, direcciones exactas ni teléfonos de particulares.
