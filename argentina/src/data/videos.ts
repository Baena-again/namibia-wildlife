import type { ZoneId } from "./types";

/** Titles are ours, short and in Spanish; the channel is credited under each one. */
export type Video = { id: string; title: string; channel: string; seconds: number; zone: ZoneId; why: string; animalIds: string[]; view?: string };

/** Short YouTube videos. They need a connection; everything else in the app does not. */
export const videos: Video[] = [
  {
    "id": "7o-F-_yoKNc",
    "title": "Las cataratas desde un dron",
    "channel": "Hornero - Servicios con Drones",
    "seconds": 100,
    "zone": "iguazu",
    "why": "Mirad desde el aire la forma de la Garganta del Diablo y cómo el río se parte en muchos saltos.",
    "animalIds": []
  },
  {
    "id": "YJZnoQLCEXs",
    "title": "Coatíes en las pasarelas",
    "channel": "Sir Chandler",
    "seconds": 103,
    "zone": "iguazu",
    "why": "Fijaos en el hocico largo y la cola anillada, y en cómo se acercan a la comida: nunca les deis nada.",
    "animalIds": [
      "south-american-coati"
    ]
  },
  {
    "id": "iIBD1LXhXPg",
    "title": "El yaguareté de la selva misionera",
    "channel": "Proyecto Yaguarete",
    "seconds": 172,
    "zone": "iguazu",
    "why": "Fijaos en el dibujo de las manchas: es distinto en cada yaguareté y sirve para identificarlo.",
    "animalIds": [
      "jaguar"
    ]
  },
  {
    "id": "elubUV0EAMc",
    "title": "El tucán grande",
    "channel": "Animales Asombrosos REM",
    "seconds": 160,
    "zone": "iguazu",
    "why": "Observa el pico enorme y naranja con la mancha negra en la punta, su mejor seña para reconocerlo.",
    "animalIds": [
      "toco-toucan"
    ]
  },
  {
    "id": "Nfj6-OqXtag",
    "title": "Los vencejos de la cascada",
    "channel": "iati88",
    "seconds": 238,
    "zone": "iguazu",
    "why": "Mirad cómo se aferran a la roca mojada junto al salto; está filmado en las pasarelas de Cataratas.",
    "animalIds": [
      "great-dusky-swift"
    ]
  },
  {
    "id": "7msIVAOfvYs",
    "title": "El hornero construye su nido",
    "channel": "iati88",
    "seconds": 219,
    "zone": "buenos-aires",
    "why": "Observa cómo levanta con barro las paredes del nido hasta cerrar el horno.",
    "animalIds": [
      "rufous-hornero"
    ]
  },
  {
    "id": "tJioexdJDpc",
    "title": "Aves en la reserva de la ciudad",
    "channel": "Radio Nacional Argentina AM870",
    "seconds": 130,
    "zone": "buenos-aires",
    "why": "Cuenta cuántas aves distintas aparecen: después podrás buscarlas en la reserva.",
    "animalIds": []
  },
  {
    "id": "u6Ryhqe2MoI",
    "title": "El fileteado porteño",
    "channel": "Canal Siete",
    "seconds": 129,
    "zone": "buenos-aires",
    "why": "Buscad las volutas, las flores y los colores fuertes, y luego encontradlos en carteles de la ciudad.",
    "animalIds": []
  },
  {
    "id": "sl2VpopUhsA",
    "title": "El puente de hielo que se derrumba",
    "channel": "National Geographic España",
    "seconds": 135,
    "zone": "patagonia",
    "view": "perito-moreno",
    "why": "Mirad el arco de hielo y esperad el momento en que se derrumba sobre el agua.",
    "animalIds": []
  },
  {
    "id": "X2lJu8oEw2k",
    "title": "La subida a la Laguna de los Tres",
    "channel": "Dalmichurri",
    "seconds": 241,
    "zone": "patagonia",
    "why": "Fijaos en los carteles de kilómetros de la senda Fitz Roy: son 10, y la laguna está al final.",
    "animalIds": []
  },
  {
    "id": "U55mh_Cxrc8",
    "title": "El cóndor, vigía de los Andes",
    "channel": "Parque Patagonia Argentina",
    "seconds": 60,
    "zone": "patagonia",
    "why": "Compara el tamaño y la silueta de los cóndores posados en la roca, y mira cómo abren las alas.",
    "animalIds": [
      "andean-condor"
    ]
  },
  {
    "id": "P85G66B3inA",
    "title": "El puma y su efecto en las aves",
    "channel": "Fundación Rewilding Argentina",
    "seconds": 168,
    "zone": "patagonia",
    "why": "Descubre cómo la presencia del puma puede ayudar a las aves que anidan en la estepa.",
    "animalIds": [
      "puma"
    ]
  },
  {
    "id": "aQcNtOmv7mo",
    "title": "El huemul, fantasma de los Andes",
    "channel": "Fundación Temaikèn",
    "seconds": 127,
    "zone": "patagonia",
    "why": "Quédate con la cara y las orejas grandes del huemul, un ciervo andino muy difícil de ver.",
    "animalIds": [
      "south-andean-huemul"
    ]
  },
  {
    "id": "O3fT0dyEj7c",
    "title": "El carpintero gigante",
    "channel": "Multicosmos Audiovisual",
    "seconds": 156,
    "zone": "patagonia",
    "why": "Mirad el mapa de dónde vive y cómo se mueve por los troncos del bosque andino.",
    "animalIds": [
      "magellanic-woodpecker"
    ]
  }
];
