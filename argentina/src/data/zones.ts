import type { Zone, ZoneId } from "./types";

export const zones: Zone[] = [
  {
    id: "iguazu",
    name: "Iguazú",
    short: "Iguazú",
    dates: "12 – 15 mar",
    blurb: "Selva, tierra roja y el ruido del agua antes de verla.",
    climate: "Calor húmedo y chaparrones. Repelente, agua y ropa que se seque rápido.",
    polygon: [[64, 14.5], [67, 10], [70, 6], [81, 7], [82, 12.5], [84, 11], [86.5, 13], [84, 17], [80, 20.5], [73, 22.5], [69, 25], [69, 21], [62, 20], [64, 16]],
    pin: [80.5, 17],
  },
  {
    id: "buenos-aires",
    name: "Buenos Aires",
    short: "Buenos Aires",
    dates: "15 – 21 mar",
    blurb: "Una ciudad con lagartos, cotorras y una reserva junto al río.",
    climate: "Final del verano: días templados o calurosos y alguna tormenta.",
    polygon: [[43, 36], [48, 34], [55, 31], [56, 28.5], [60, 28.5], [62, 31], [67, 32], [68, 35], [75, 37], [73, 41], [67, 44.5], [55, 47], [51, 50.5], [48, 49], [48, 45], [43.5, 40]],
    pin: [72.5, 37.5],
  },
  {
    id: "patagonia",
    name: "Patagonia",
    short: "Patagonia",
    dates: "21 – 25 mar",
    blurb: "Hielo azul, viento y cóndores sobre las agujas de granito.",
    climate: "Principio de otoño: frío al amanecer, viento y cuatro estaciones en un día.",
    polygon: [[27, 49], [31, 50], [43, 55], [41, 61], [43, 66], [38, 73], [31, 80], [29.5, 87], [20, 87], [17, 81], [11.5, 78], [12, 74], [15, 68], [15.5, 58], [19, 53]],
    pin: [17.5, 71],
  },
];

export const zoneById = Object.fromEntries(zones.map((z) => [z.id, z])) as Record<ZoneId, Zone>;
