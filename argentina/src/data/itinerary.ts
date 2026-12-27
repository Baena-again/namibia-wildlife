import type { ZoneId } from "./types";

export type Day = {
  /** Local date, also the key of the diary note. */
  id: string;
  dayNumber: number;
  label: string;
  title: string;
  zone: ZoneId;
  summary: string;
  /** The one thing that can spoil the day. */
  warn?: string;
  plan: { time: string; text: string }[];
  /** Missing = not booked yet. No booking references here: this repo is public. */
  lodging?: { name: string; phone?: string; query?: string };
  /** Computed with PyEphem for each place, flat horizon, UTC-3. */
  sunrise?: string;
  sunset?: string;
  moon?: number;
  /** Who stands on the opening landscape, when it is not the first of the day. */
  /** Card on the day's plate; "" for none. */
  lead?: string;
  /** Painted landscape for this day when it is not the stage's usual one. */
  view?: string;
  /** Landmarks, in Buenos Aires. */
  placeIds?: string[];
  animalIds: string[];
};

export const TRIP_START = "2027-03-11";
export const TRIP_END = "2027-03-25";

export const days: Day[] = [
  {
    id: "2027-03-11", dayNumber: 1, label: "jueves 11 de marzo", title: "Despegamos", zone: "iguazu",
    summary: "Vuelo desde España. Buen momento para la última lección.",
    plan: [{ time: "Por confirmar", text: "Vuelo de ida y conexión hasta Iguazú." }, { time: "En el avión", text: "Sellar la cápsula del tiempo si aún está abierta." }],
    animalIds: ["south-american-coati", "toco-toucan", "great-dusky-swift"],
  },
  {
    id: "2027-03-12", dayNumber: 2, label: "viernes 12 de marzo", title: "Primera tarde de selva", zone: "iguazu",
    summary: "Llegada y toma de contacto. Horneros y benteveos se dejan ver en el propio pueblo.",
    plan: [{ time: "Por confirmar", text: "Llegada a Puerto Iguazú." }, { time: "Tarde", text: "Paseo suave y cena pronto: mañana se madruga." }],
    sunrise: "06:37", sunset: "18:57", moon: 21,
    animalIds: ["rufous-hornero", "great-kiskadee", "plush-crested-jay"],
  },
  {
    id: "2027-03-13", dayNumber: 3, label: "sábado 13 de marzo", title: "Las cataratas de frente", zone: "iguazu",
    summary: "Propuesta: lado brasileño, la gran vista panorámica. Es la forma de acercarse a la Garganta mientras la pasarela argentina siga cerrada. La brasileña también cierra si el río baja muy crecido: miradlo la víspera.",
    warn: "El pasaporte debe valer 6 meses desde el día en que salgáis de Brasil. Llevad el billete de vuelta y la reserva del hotel: pueden pedirlos.",
    plan: [{ time: "08:30", text: "Abre el lado brasileño en fin de semana, hasta las 16:00. Entrada en línea, con día y hora." }, { time: "15:00", text: "Desde esta hora, entrada en el lodge." }],
    lodging: { name: "La Reserva Virgin Lodge", phone: "+54 9 3757 32-7558", query: "La Reserva Virgin Lodge Puerto Iguazú" },
    sunrise: "06:38", sunset: "18:56", moon: 31,
    animalIds: ["south-american-coati", "great-dusky-swift", "toco-toucan", "black-horned-capuchin", "anhinga"],
  },
  {
    id: "2027-03-14", dayNumber: 4, label: "domingo 14 de marzo", title: "Dentro de la selva", zone: "iguazu",
    summary: "Lado argentino: circuitos Superior e Inferior y, si os quedan piernas, el sendero Macuco.",
    warn: "Pasarela argentina de la Garganta del Diablo cerrada y sin fecha (consultado en diciembre). Miradlo antes de ir.",
    plan: [{ time: "08:00", text: "Abre el parque. Primero el Inferior, antes del calor." }, { time: "15:00", text: "Último acceso al sendero Macuco: 7,6 km ida y vuelta, unas 3 horas. Puede cerrar si ha llovido." }, { time: "Al caer el sol", text: "Idea: la visita guiada «Atardecer en Cataratas» figura en el calendario de hoy. Plazas limitadas y entrada aparte." }],
    sunrise: "06:38", sunset: "18:55", moon: 41,
    animalIds: ["black-horned-capuchin", "azaras-agouti", "ingrams-squirrel", "broad-snouted-caiman", "great-dusky-swift", "red-brocket"],
  },
  {
    id: "2027-03-15", dayNumber: 5, label: "lunes 15 de marzo", title: "De la selva a Palermo", zone: "iguazu",
    summary: "Última mañana de cataratas y vuelo a Buenos Aires por la noche.",
    warn: "Aterrizáis a las 21:02 y la entrada al apartamento es hasta las 22:00. Avisad al anfitrión.",
    plan: [{ time: "Mañana", text: "Repetir el circuito favorito: guardad la entrada de ayer, el segundo día lleva 50 % de descuento." }, { time: "19:01", text: "Vuelo JetSMART JA3157 a Aeroparque." }, { time: "21:02", text: "Llegada y traslado a Palermo." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:39", sunset: "18:54", moon: 53,
    animalIds: ["plush-crested-jay", "toco-toucan", "south-american-coati"],
  },
  {
    id: "2027-03-16", dayNumber: 6, label: "martes 16 de marzo", title: "Horneros en el césped", zone: "buenos-aires",
    summary: "Día de trabajo con escapada a los lagos de Palermo y la Floralis. El MALBA cierra los martes.",
    plan: [{ time: "Mañana", text: "Trabajo." }, { time: "16:30", text: "Lagos y Rosedal, de martes a domingo. Las webs municipales dan dos cierres, 18:00 y 19:30: id antes de las 17:00. Cierra con lluvia." }, { time: "18:30", text: "Floralis Genérica, con la última luz." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:54", sunset: "19:11", moon: 64,
    lead: "rufous-hornero",
    placeIds: ["planetario", "floralis-generica"],
    animalIds: ["rufous-hornero", "monk-parakeet", "southern-lapwing", "great-kiskadee"],
  },
  {
    id: "2027-03-17", dayNumber: 7, label: "miércoles 17 de marzo", title: "Lagartos junto al río", zone: "buenos-aires",
    summary: "La Reserva Costanera Sur a primera hora: el mejor rato de fauna de la ciudad, y gratis. Al lado, Puerto Madero.",
    plan: [{ time: "08:00", text: "Abre la reserva, de martes a domingo. Llevad agua y repelente." }, { time: "11:00", text: "Puente de la Mujer y Museo Casa Rosada, que abre a esa hora." }, { time: "Tarde", text: "Trabajo." }, { time: "18:30", text: "MALBA: los miércoles cuesta la mitad y cierra a las 20:00." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:54", sunset: "19:09", moon: 75,
    lead: "black-and-white-tegu",
    placeIds: ["puente-de-la-mujer", "casa-rosada", "malba"],
    animalIds: ["black-and-white-tegu", "hilaires-turtle", "brazilian-guinea-pig", "red-crested-cardinal", "coypu", "anhinga", "black-necked-swan"],
  },
  {
    id: "2027-03-18", dayNumber: 8, label: "jueves 18 de marzo", title: "Del Congreso al Obelisco", zone: "buenos-aires",
    summary: "Trabajo y tarde por el centro, siguiendo la Avenida de Mayo.",
    plan: [{ time: "Mañana", text: "Trabajo." }, { time: "15:00", text: "Palacio del Congreso: visita gratuita con inscripción y pasaporte." }, { time: "17:00", text: "Palacio Barolo, solo con visita guiada reservada." }, { time: "Atardecer", text: "Mirador del Obelisco, abierto hasta las 23:45." }, { time: "Otra idea", text: "San Telmo y Caminito, de día. Contad media jornada." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:55", sunset: "19:08", moon: 84,
    placeIds: ["obelisco", "palacio-barolo", "congreso", "caminito"],
    animalIds: ["monk-parakeet", "rufous-hornero", "great-kiskadee"],
  },
  {
    id: "2027-03-19", dayNumber: 9, label: "viernes 19 de marzo", title: "Víspera de boda", zone: "buenos-aires",
    summary: "Recoleta a primera hora, último recado y a dormir pronto. O no.",
    plan: [{ time: "09:00", text: "Cementerio de la Recoleta, recién abierto." }, { time: "11:00", text: "Teatro Colón: visitas cada 15 minutos." }, { time: "Tarde", text: "Trabajo. El Ateneo cierra a las 21:00." }, { time: "Noche", text: "Posible visita nocturna gratuita a la Reserva Costanera Sur. La fecha de 2027 está por confirmar; suele requerir inscripción esa misma semana." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:56", sunset: "19:06", moon: 92,
    placeIds: ["teatro-colon", "ateneo-grand-splendid", "cementerio-recoleta"],
    animalIds: ["southern-lapwing", "monk-parakeet", "rufous-hornero"],
  },
  {
    id: "2027-03-20", dayNumber: 10, label: "sábado 20 de marzo", title: "¡Boda!", zone: "buenos-aires",
    summary: "Hoy no se buscan bichos. Si acaso, bailarines.",
    warn: "Mañana hay que dejar el apartamento antes de las 10:00: maletas casi hechas antes de la fiesta.",
    plan: [{ time: "Todo el día", text: "Boda. Un vaso de agua entre brindis." }],
    lodging: { name: "Apartamento en Palermo Soho" },
    sunrise: "06:57", sunset: "19:05", moon: 97,
    lead: "",
    animalIds: ["rufous-hornero", "monk-parakeet", "great-kiskadee"],
  },
  {
    id: "2027-03-21", dayNumber: 11, label: "domingo 21 de marzo", title: "Rumbo al hielo", zone: "patagonia",
    summary: "Volamos al sur. Del aeropuerto al pueblo ya es estepa: ojos en la ventanilla.",
    warn: "Llenad el depósito en El Calafate esta tarde: en El Chaltén solo hay una gasolinera.",
    plan: [{ time: "10:00", text: "Límite para dejar el apartamento." }, { time: "14:35", text: "Vuelo Aerolíneas AR1898 desde Aeroparque." }, { time: "17:55", text: "Llegada a El Calafate." }, { time: "18:30", text: "Recoger el coche en el aeropuerto." }],
    lodging: { name: "Hotel Picos del Sur, El Calafate", phone: "+54 2902 493650", query: "Hotel Picos del Sur El Calafate" },
    sunrise: "07:52", sunset: "19:59", moon: 100,
    view: "perito-moreno",
    animalIds: ["lesser-rhea", "upland-goose", "south-american-grey-fox"],
  },
  {
    id: "2027-03-22", dayNumber: 12, label: "lunes 22 de marzo", title: "El glaciar y la Ruta 40", zone: "patagonia",
    summary: "Perito Moreno por la mañana y carretera a El Chaltén. Unos 380 km en total: día grande, con horario.",
    warn: "Salid del glaciar hacia las 14:00 para llegar con luz. El minitrekking no cabe hoy.",
    plan: [{ time: "07:45", text: "Salida hacia el glaciar, a 80 km, ya con luz. El parque abre a las 08:00." }, { time: "09:00", text: "Pasarelas, sin prisa." }, { time: "14:00", text: "Hacia El Chaltén: 220 km asfaltados desde El Calafate." }, { time: "A mitad", text: "Parada en La Leona." }, { time: "Noche", text: "Mirad el viento y decidid qué caminata va mañana." }],
    lodging: { name: "Hotel Piedras Blancas, El Chaltén", phone: "+54 2962 407791", query: "Hotel Piedras Blancas El Chaltén" },
    sunrise: "07:56", sunset: "20:00", moon: 100,
    view: "perito-moreno",
    animalIds: ["guanaco", "lesser-rhea", "andean-condor", "south-american-grey-fox", "upland-goose", "black-chested-buzzard-eagle"],
  },
  {
    id: "2027-03-23", dayNumber: 13, label: "martes 23 de marzo", title: "A los pies del Fitz Roy", zone: "patagonia",
    summary: "Laguna de los Tres si el viento deja. Hoy y mañana son intercambiables: la larga, el día más tranquilo.",
    warn: "Entrada solo en línea y con tarjeta. En los senderos no hay cobertura: descargadla antes.",
    plan: [{ time: "07:58", text: "Amanecer desde cerca del pueblo, con la luna casi llena aún sobre el oeste." }, { time: "08:30", text: "Laguna de los Tres: 10 km de ida, 750 m de subida, unas 8-9 h en total." }],
    lodging: { name: "Hotel Piedras Blancas, El Chaltén", phone: "+54 2962 407791", query: "Hotel Piedras Blancas El Chaltén" },
    sunrise: "07:58", sunset: "19:57", moon: 97,
    animalIds: ["andean-condor", "magellanic-woodpecker", "south-andean-huemul", "culpeo-fox"],
  },
  {
    id: "2027-03-24", dayNumber: 14, label: "miércoles 24 de marzo", title: "Bosque de carpinteros", zone: "patagonia",
    summary: "Laguna Torre, más suave que ayer y con buen bosque para escuchar al carpintero gigante. Es festivo: madrugad.",
    plan: [{ time: "09:00", text: "Laguna Torre: 9 km de ida, 250 m de subida, unas 7-8 h en total." }, { time: "Tarde", text: "Si quedan piernas, Mirador de los Cóndores: unas 2 horas entre ir y volver." }],
    lodging: { name: "Hotel Piedras Blancas, El Chaltén", phone: "+54 2962 407791", query: "Hotel Piedras Blancas El Chaltén" },
    sunrise: "07:59", sunset: "19:55", moon: 92,
    animalIds: ["magellanic-woodpecker", "andean-condor", "torrent-duck", "south-andean-huemul"],
  },
  {
    id: "2027-03-25", dayNumber: 15, label: "jueves 25 de marzo", title: "Flamencos de despedida", zone: "patagonia",
    summary: "Vuelta a El Calafate y último paseo entre flamencos en Laguna Nimez. Y se abre la cápsula.",
    warn: "Salid de El Chaltén antes de las 11:30 si queréis parar en Laguna Nimez. El coche se devuelve a las 18:30 en el aeropuerto.",
    plan: [{ time: "10:00", text: "Límite para dejar el hotel." }, { time: "11:30", text: "Como tarde, en marcha hacia El Calafate: 220 km." }, { time: "14:30", text: "Laguna Nimez, si vais bien de hora: 3 km. Llevad pesos en efectivo." }, { time: "18:30", text: "Devolver el coche en el aeropuerto." }, { time: "Por confirmar", text: "Vuelo de salida de El Calafate." }],
    sunrise: "07:59", sunset: "19:50", moon: 86,
    animalIds: ["chilean-flamingo", "black-necked-swan", "upland-goose", "black-faced-ibis", "southern-lapwing", "guanaco"],
  },
];
