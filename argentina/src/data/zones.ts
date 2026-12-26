import type { Zone, ZoneId } from "./types";

export const zones: Zone[] = [
  {
    id: "iguazu",
    name: "Iguazú",
    short: "Iguazú",
    dates: "12 – 15 mar",
    blurb: "Selva, tierra roja y el ruido del agua antes de verla.",
    climate: "Calor húmedo y chaparrones. Repelente, agua y ropa que se seque rápido.",
    polygon: [[83.5, 16.2], [81.9, 20.2], [77.5, 23.2], [71.5, 24.2], [65.5, 23.2], [61.1, 20.2], [59.5, 16.2], [61.1, 12.2], [65.5, 9.3], [71.5, 8.2], [77.5, 9.3], [81.9, 12.2]],
    pin: [76.5, 16.2],
  },
  {
    id: "buenos-aires",
    name: "Buenos Aires",
    short: "Buenos Aires",
    dates: "15 – 21 mar",
    blurb: "Una ciudad con lagartos, cotorras y una reserva junto al río.",
    climate: "Final del verano: días templados o calurosos y alguna tormenta.",
    polygon: [[76.5, 39.7], [74.9, 43.7], [70.5, 46.6], [64.5, 47.7], [58.5, 46.6], [54.1, 43.7], [52.5, 39.7], [54.1, 35.7], [58.5, 32.8], [64.5, 31.7], [70.5, 32.8], [74.9, 35.7]],
    pin: [64.5, 39.7],
  },
  {
    id: "patagonia",
    name: "Patagonia",
    short: "Patagonia",
    dates: "21 – 25 mar",
    blurb: "Hielo azul, viento y cóndores sobre las agujas de granito.",
    climate: "Principio de otoño: frío al amanecer, viento y cuatro estaciones en un día.",
    polygon: [[39.6, 80.3], [37.9, 84.3], [33.6, 87.2], [27.6, 88.3], [21.6, 87.2], [17.2, 84.3], [15.6, 80.3], [17.2, 76.3], [21.6, 73.3], [27.6, 72.3], [33.6, 73.3], [37.9, 76.3]],
    pin: [21.6, 80.3],
  },
];

export const zoneById = Object.fromEntries(zones.map((z) => [z.id, z])) as Record<ZoneId, Zone>;
