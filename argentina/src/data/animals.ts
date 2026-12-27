import type { Animal } from "./types";
import { art } from "./art";

/**
 * The 39 stickers, in album order. Every text was researched for this trip;
 * sources and open doubts are in argentina/docs/fuentes-animales.md.
 * `see`, `imgCm` and `colours` are our own estimates, not sourced data.
 */
const cards: Omit<Animal, "image">[] = [
  {
    "id": "south-american-coati",
    "num": 1,
    "commonName": "Coatí",
    "commonNameEn": "South American Coati",
    "scientificName": "Nasua nasua",
    "category": "Carnívoros",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 55–73 cm (+ cola 45–75 cm)",
      "weight": "4–8 kg",
      "compare": "Pesa como un gato doméstico grande, con una cola casi tan larga como el cuerpo"
    },
    "description": "Mamífero de cabeza triangular, hocico largo y muy móvil y cola anillada que suele llevar levantada. Las hembras y los jóvenes van en grupos de hasta 30, mientras que el macho adulto es solitario.",
    "distinguish": "Hocico largo y afilado, y cola larga con anillos claros y oscuros, que suele llevar levantada. El cuerpo es pardo rojizo, con las patas más oscuras. Se mueve de día.",
    "others": [
      {
        "name": "Aguará popé (el mapache de la zona)",
        "text": "Tiene un antifaz negro y el cuerpo rechoncho, y sale sobre todo del atardecer a la mañana."
      }
    ],
    "spottingTips": "Es el mamífero que más se deja ver en Iguazú: suele cruzarse con los visitantes en las pasarelas y ronda las zonas de comida. Puede morder y transmitir enfermedades, así que no le deis de comer ni lo toquéis, y llevad la comida guardada.",
    "march": "",
    "whereToSee": [
      "Pasarelas del Parque Nacional Iguazú",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Puede girar la articulación del tobillo para bajar de los árboles cabeza abajo.",
      "Los que comen restos de los turistas se ven más grandes que los del interior de la selva, y se juntan en aglomeraciones que no se dan en la naturaleza."
    ],
    "kind": "pelo",
    "sizeClass": 2,
    "colours": [
      "marron",
      "rojizo"
    ],
    "imgCm": 85,
    "kg": 6
  },
  {
    "id": "toco-toucan",
    "num": 2,
    "commonName": "Tucán grande",
    "commonNameEn": "Toco toucan",
    "scientificName": "Ramphastos toco",
    "category": "Aves",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud 55–63 cm (pico de 14–23 cm)",
      "weight": "500–800 g",
      "compare": "El mayor de los tucanes"
    },
    "description": "El mayor de los tucanes: cuerpo negro brillante, garganta y pecho blancos y un enorme pico anaranjado con una gran mancha negra en la punta. Come sobre todo fruta, que completa con insectos, huevos y pollos de otras aves.",
    "distinguish": "Pico enorme y anaranjado, con una gran mancha negra en la punta. La garganta y el pecho son blancos, y el resto del cuerpo, negro, con una mancha roja bajo la cola.",
    "others": [
      {
        "name": "Tucán pico verde",
        "text": "El otro tucán grande de Misiones. Es más pequeño (42–48 cm), con el pico verdoso y la garganta y el pecho amarillos, con rojo debajo."
      }
    ],
    "spottingTips": "En el Parque Nacional Iguazú, mirad hacia las copas de los árboles mientras recorréis los circuitos de las cataratas: suele ir solo o en grupos pequeños, saltando de rama en rama. En vuelo alterna aleteos fuertes y planeos, con una trayectoria ondulada.",
    "march": "",
    "whereToSee": [
      "Circuitos de las cataratas, Parque Nacional Iguazú",
      "Lado brasileño de las cataratas"
    ],
    "funFacts": [
      "Su pico funciona como un radiador: regula el flujo de sangre que le llega para soltar calor.",
      "Aunque parece pesadísimo, el pico es ligero porque por dentro es en gran parte hueco."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "negro",
      "blanco",
      "amarillo"
    ],
    "imgCm": 58,
    "kg": 0.65
  },
  {
    "id": "plush-crested-jay",
    "num": 3,
    "commonName": "Urraca común",
    "commonNameEn": "Plush-crested jay",
    "scientificName": "Cyanocorax chrysops",
    "category": "Aves",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 33–37 cm",
      "weight": "127–170 g",
      "compare": "Más pequeña que el tucán grande y mucho más ligera"
    },
    "description": "Córvido social y ruidoso, de cabeza y pecho negros, dorso azul violáceo oscuro, vientre crema amarillento y ojos amarillos con manchas azules alrededor. Lleva un copete corto y aterciopelado.",
    "distinguish": "Ojo amarillo con manchas azules alrededor, sobre una cabeza negra de copete corto. El vientre y la punta de la cola son de color crema; el dorso, azul oscuro.",
    "others": [
      {
        "name": "Urraca azul",
        "text": "Algo mayor (38–40 cm), azul por todo el cuerpo salvo la cabeza y el pecho, que son negros, y con los ojos oscuros."
      }
    ],
    "spottingTips": "Buscadla en grupo en las zonas concurridas del Parque Nacional Iguazú, a menudo comiendo en el suelo. Está muy acostumbrada a la gente y se acerca mucho: no le deis comida ni dejéis la vuestra a su alcance.",
    "march": "Está todo el año, y suele buscar comida en grupos de hasta 10 o 12 aves.",
    "whereToSee": [
      "Parque Nacional Iguazú (área Cataratas)",
      "Lado brasileño de las cataratas"
    ],
    "funFacts": [
      "Es muy inquieta: busca comida a todas las alturas del bosque, saltando de rama en rama en grupos de hasta 10 o 12 aves.",
      "Su nombre en inglés, «plush-crested», viene del copete corto y tieso, que parece de felpa."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "azul",
      "negro",
      "amarillo",
      "blanco"
    ],
    "imgCm": 34,
    "kg": 0.15
  },
  {
    "id": "great-dusky-swift",
    "num": 4,
    "commonName": "Vencejo de cascada",
    "commonNameEn": "Great dusky swift",
    "scientificName": "Cypseloides senex",
    "category": "Aves",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 18 cm",
      "weight": "56–110 g",
      "compare": "Tan largo como un hornero, pero con alas largas y afiladas"
    },
    "description": "Ave emblema del Parque Nacional Iguazú: parda, con la cabeza grisácea y alas largas y agudas. Duerme y cría en las paredes de roca junto a los saltos o detrás de ellos, y atraviesa las cortinas de agua para llegar.",
    "distinguish": "Alas largas y afiladas, en forma de hoz, cuerpo pardo oscuro y cola corta. Pasa casi todo el tiempo volando y solo se agarra a paredes verticales. Una silueta oscura que entra en la cascada es la mejor pista.",
    "others": [
      {
        "name": "Golondrinas",
        "text": "Suelen tener la cola más ahorquillada y se posan en cables o ramas."
      }
    ],
    "spottingTips": "Id a primera hora, desde la apertura a las 8:00, o guardaos una pasarela con vistas a los saltos para el final de la visita. El regreso en masa a dormir tras el agua es al atardecer, y en marzo el sol se pone después del cierre del parque (18:00), así que no contéis con verlo entero. Buscad siluetas oscuras contra la espuma y rocas mojadas con aves agarradas, siempre desde la pasarela.",
    "march": "Presente en marzo: se considera residente todo el año, y grupos de observadores vieron miles entrando tras las cataratas al atardecer en marzo de 2024 (también en marzo de 2025 y 2026).",
    "whereToSee": [
      "Circuitos Superior e Inferior"
    ],
    "funFacts": [
      "Construye el nido con musgo y piedrecitas pegados con barro, al lado o detrás de una cascada.",
      "Los pollos se estrenan volando desde el acantilado, a través de una cortina de agua."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "marron",
      "negro"
    ],
    "imgCm": 18,
    "kg": 0.083
  },
  {
    "id": "black-horned-capuchin",
    "num": 5,
    "commonName": "Mono caí",
    "commonNameEn": "Black-horned Capuchin",
    "scientificName": "Sapajus nigritus",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "media",
    "see": 4,
    "size": {
      "measure": "Longitud 32–55 cm (+ cola 35–50 cm)",
      "weight": "2–3,3 kg",
      "compare": "Más ligero que un gato doméstico"
    },
    "description": "Mono pardo oscuro, de patas y cola casi negras, con la cara enmarcada en blanco y dos mechones negros en la cabeza que parecen cuernos. Es diurno y vive en grupos en los árboles.",
    "distinguish": "Dos mechones negros en la cabeza, como cuernitos, y la cara bordeada de un blanco crema. El cuerpo es pardo, y las patas y la cola, casi negras.",
    "others": [],
    "spottingTips": "Mirad a las copas y a media altura en el Paseo Inferior y el Sendero Macuco, y prestad atención a los silbidos y al ruido de ramas y frutos. Algunos roban comida: no les deis nada y mantened las mochilas cerradas.",
    "march": "",
    "whereToSee": [
      "Paseo Inferior (Parque Nacional Iguazú)",
      "Sendero Macuco (Parque Nacional Iguazú)",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Es muy hábil con las manos: puede usar herramientas para llegar a la comida, y en un experimento de campo en Argentina también lo hicieron monos en libertad.",
      "Pasa alrededor del 70 % del día buscando comida."
    ],
    "kind": "pelo",
    "sizeClass": 2,
    "colours": [
      "marron",
      "negro"
    ],
    "imgCm": 60,
    "kg": 2.7
  },
  {
    "id": "broad-snouted-caiman",
    "num": 6,
    "commonName": "Yacaré overo",
    "commonNameEn": "Broad-snouted caiman",
    "scientificName": "Caiman latirostris",
    "category": "Reptiles",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 2–2,5 m (excepcional 3,5 m)",
      "weight": "Muy variable: 23–65 kg en cautividad",
      "compare": "Los adultos suelen ser más largos que la altura de una persona"
    },
    "description": "Caimán robusto de tonos verde oliva, más oscuro por el lomo, con el hocico corto y muy ancho que le da su otro nombre, yacaré ñato. Prefiere aguas dulces tranquilas y come desde caracoles hasta peces, aves y pequeños mamíferos.",
    "distinguish": "Hocico corto y muy ancho. El dorso es oscuro y acorazado, y los flancos y el vientre, de un verde amarillento.",
    "others": [
      {
        "name": "Yacaré negro",
        "text": "Tiene el hocico más estrecho y alargado, y manchas oscuras bien definidas en la mandíbula inferior."
      }
    ],
    "spottingTips": "Desde las pasarelas, revisad con calma las orillas y los remansos del río. Mantened siempre la distancia, no salgáis del sendero y, si aparece uno en la pasarela, retroceded y avisad a los guardaparques.",
    "march": "",
    "whereToSee": [
      "Remansos y orillas del río Iguazú superior"
    ],
    "funFacts": [
      "La temperatura del nido decide el sexo de las crías: los huevos más cálidos dan machos y los más frescos, hembras.",
      "Su hocico ancho le viene muy bien para triturar las conchas de los caracoles que come."
    ],
    "kind": "escama",
    "sizeClass": 4,
    "colours": [
      "verde",
      "marron"
    ],
    "imgCm": 220,
    "kg": 44
  },
  {
    "id": "ingrams-squirrel",
    "num": 7,
    "commonName": "Serelepe",
    "commonNameEn": "Ingram's Squirrel",
    "scientificName": "Sciurus brasiliensis ingrami",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 16–20 cm (+ cola 13,5–20 cm)",
      "weight": "160–300 g",
      "compare": "Pequeña, con la cola casi tan larga como el cuerpo"
    },
    "description": "Ardilla de color oliváceo, vientre gris o crema y cola larga, frondosa y algo rojiza. Es diurna, muy arborícola y casi siempre solitaria.",
    "distinguish": "Ardilla pequeña de color oliváceo, con el vientre crema y una cola larga y frondosa de tono rojizo. Es la ardilla nativa de la selva misionera.",
    "others": [
      {
        "name": "Ardilla de panza roja",
        "text": "Asiática e introducida, tiene el vientre rojizo. Es la que podríais ver en el Jardín Botánico de Buenos Aires."
      }
    ],
    "spottingTips": "Buscadla por la mañana y por la tarde en los troncos y a media altura, sobre todo cerca de palmeras pindó con fruto. Si se asusta, sube corriendo y suelta un castañeteo continuo que la delata.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Come sobre todo semillas y frutos de palmeras como el pindó, y entierra algunas que luego germinan.",
      "Se ha visto a varias unirse para acosar a un margay que estaba cazando."
    ],
    "kind": "pelo",
    "sizeClass": 1,
    "colours": [
      "marron",
      "rojizo"
    ],
    "imgCm": 22,
    "kg": 0.23
  },
  {
    "id": "azaras-agouti",
    "num": 8,
    "commonName": "Agutí bayo",
    "commonNameEn": "Azara's Agouti",
    "scientificName": "Dasyprocta azarae",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 42–57 cm (cola de 1–3 cm)",
      "weight": "1,3–4 kg",
      "compare": "Parecido a un conejo grande de patas finas"
    },
    "description": "Roedor esbelto de patas largas, lomo curvo y cola apenas visible, con pelaje amarillento oliváceo de aspecto jaspeado. Es diurno y vive en el suelo de la selva.",
    "distinguish": "Patas largas y finas, lomo curvo y cola que apenas se ve. El pelaje es amarillento y jaspeado, sin manchas.",
    "others": [
      {
        "name": "Paca",
        "text": "Es mucho más pesada (7–15 kg), nocturna y con hileras de manchas blancas."
      }
    ],
    "spottingTips": "Caminad en silencio por el Sendero Macuco a primera hora y mirad el suelo entre la hojarasca. También está activo al final de la tarde, pero el acceso al sendero cierra a las 15:00. Es tímido y huye a toda velocidad.",
    "march": "",
    "whereToSee": [
      "Sendero Macuco (Parque Nacional Iguazú)",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Entierra semillas y frutos para los tiempos de escasez, y así ayuda a sembrar la selva.",
      "Como no suele excavar, duerme en troncos huecos o en madrigueras abandonadas."
    ],
    "kind": "pelo",
    "sizeClass": 2,
    "colours": [
      "marron",
      "amarillo"
    ],
    "imgCm": 50,
    "kg": 2.6
  },
  {
    "id": "red-brocket",
    "num": 9,
    "commonName": "Corzuela colorada",
    "commonNameEn": "Red Brocket",
    "scientificName": "Mazama rufa",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 2,
    "size": {
      "measure": "Longitud 104–144 cm (+ cola 10–15 cm); altura 58–80 cm",
      "weight": "18–65 kg",
      "compare": "Parecida en tamaño a un corzo"
    },
    "description": "Ciervo de selva robusto y de cuerpo rojizo y cuello más gris, con la frente muy oscura y la garganta blanquecina. Solo el macho lleva astas, rectas y sin ramificar, y casi siempre va sola.",
    "distinguish": "Cuerpo rojizo, frente muy oscura y garganta blanquecina, con el cuello más gris. Las astas del macho, que es el del dibujo, son cortas, rectas y sin ramificar; la hembra no tiene.",
    "others": [
      {
        "name": "Corzuela enana",
        "text": "Claramente más pequeña, de un rojo más intenso y con las patas muy oscuras."
      },
      {
        "name": "Corzuela parda",
        "text": "De color pardo grisáceo, con el vientre claro. Es poco frecuente en la selva."
      }
    ],
    "spottingTips": "Está activa de día y de noche. Vuestra mejor opción es caminar en silencio por un sendero de selva, como el Macuco, a primera hora; es tímida, así que paraos y observadla de lejos.",
    "march": "",
    "whereToSee": [
      "Sendero Macuco (Parque Nacional Iguazú)",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Las astas del macho miden solo 12–15 cm y se renuevan sin una época fija.",
      "En Misiones se reproduce sobre todo entre agosto y octubre, y suele nacer una única cría con manchas blancas."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "rojizo",
      "gris"
    ],
    "imgCm": 125,
    "kg": 41
  },
  {
    "id": "crab-eating-fox",
    "num": 10,
    "commonName": "Zorro de monte",
    "commonNameEn": "Crab-eating Fox",
    "scientificName": "Cerdocyon thous",
    "category": "Carnívoros",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 2,
    "size": {
      "measure": "Longitud 54–78 cm (+ cola 22–41 cm)",
      "weight": "4,5–8,5 kg",
      "compare": "Del tamaño de un perro pequeño"
    },
    "description": "Zorro compacto de pelo corto y oscuro, a menudo con una banda negra en el lomo y con la parte baja de las patas y la punta de la cola casi negras. Vive en pareja estable, a veces con sus juveniles.",
    "distinguish": "La parte baja de las patas y la punta de la cola son casi negras, y una banda oscura le recorre el lomo. Es un zorro compacto y robusto, de pelo corto y gris oscuro.",
    "others": [
      {
        "name": "Zorro gris pampeano",
        "text": "Es menos robusto, con el hocico y las orejas más largos y la cola más larga y voluminosa. No tiene las patas tan oscuras."
      }
    ],
    "spottingTips": "Es nocturno y crepuscular, aunque a veces se mueve de día. Estad atentos al amanecer y al anochecer en los caminos de selva; si lo veis, no lo atraigáis con comida.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Come casi de todo: frutos, insectos, crustáceos, anfibios, aves, pequeños mamíferos y carroña.",
      "La pareja y sus crías se mantienen en contacto con vocalizaciones muy agudas."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "gris",
      "negro",
      "marron"
    ],
    "imgCm": 92,
    "kg": 6.5
  },
  {
    "id": "collared-peccary",
    "num": 11,
    "commonName": "Pecarí de collar",
    "commonNameEn": "Collared Peccary",
    "scientificName": "Dicotyles tajacu",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 1,
    "size": {
      "measure": "Longitud 80–106 cm; altura 30–50 cm",
      "weight": "15–28 kg",
      "compare": "Parecido a un jabalí pequeño, del peso de un perro mediano o grande"
    },
    "description": "Animal rechoncho, de pelo duro gris negruzco, patas finas y un collar de pelos claros por delante de los hombros. Vive en pequeños grupos, por lo general de unos 10.",
    "distinguish": "Un collar de pelos claros por delante de los hombros, sobre un pelaje duro gris negruzco. El cuerpo es rechoncho, y las patas, finas.",
    "others": [
      {
        "name": "Pecarí labiado",
        "text": "La otra especie de la selva misionera. Es mayor y más oscuro, tiene una banda blanca en la mandíbula en lugar de collar y forma manadas mucho más grandes."
      }
    ],
    "spottingTips": "Poco probable en una visita normal: es sobre todo nocturno, aunque también se mueve a primera hora de la mañana y al crepúsculo. Si aparece un grupo, quedaos a distancia y dejadlo pasar.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Los miembros del grupo se frotan entre sí el hocico con una glándula de la grupa que segrega un líquido de olor almizclado.",
      "Las crías nacen de color pardo rojizo y ya llevan el collar."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "gris",
      "negro"
    ],
    "imgCm": 93,
    "kg": 21
  },
  {
    "id": "lowland-tapir",
    "num": 12,
    "commonName": "Tapir",
    "commonNameEn": "Lowland Tapir",
    "scientificName": "Tapirus terrestris",
    "category": "Mamíferos",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 1,
    "size": {
      "measure": "Longitud unos 2 m; altura 77–110 cm",
      "weight": "150–260 kg",
      "compare": "Pesa como dos o tres personas adultas, sobre patas cortas"
    },
    "description": "El mamífero terrestre más grande de la región, también llamado anta: cuerpo macizo pardo, crin corta y una pequeña trompa flexible con la que ramonea. Es solitario y nocturno.",
    "distinguish": "Inconfundible por la pequeña trompa y el tamaño: un cuerpo macizo y pardo sobre patas cortas, con una crin corta en la nuca. Las crías, que no salen en el dibujo, tienen rayas y manchas claras y las pierden hacia los siete u ocho meses.",
    "others": [],
    "spottingTips": "Muy difícil de ver, porque se mueve de noche y cerca del agua. De día, fijaos en los senderos que deja marcados entre sus zonas de descanso y de comida, y si veis uno, dejadle espacio.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "Su trompa está formada por la unión del labio superior con la nariz.",
      "La gestación dura unos 13 meses y normalmente nace una sola cría."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "marron",
      "gris"
    ],
    "imgCm": 200,
    "kg": 205
  },
  {
    "id": "ocelot",
    "num": 13,
    "commonName": "Ocelote",
    "commonNameEn": "Ocelot",
    "scientificName": "Leopardus pardalis",
    "category": "Carnívoros",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 1,
    "size": {
      "measure": "Longitud 65–97 cm (sin cola)",
      "weight": "8,5–16 kg",
      "compare": "Como un perro mediano, bastante más grande que un gato doméstico"
    },
    "description": "El mayor de los pequeños gatos manchados, también llamado gato onza: cuerpo alargado, cola corta y manchas negras alargadas que forman estrías en el cuello. Es solitario y sobre todo nocturno.",
    "distinguish": "Manchas negras alargadas que en el cuello forman rayas, sobre un cuerpo del tamaño de un perro mediano. La cola es más bien corta y tiene bandas oscuras.",
    "others": [
      {
        "name": "Margay",
        "text": "Parece un ocelote en pequeño, pero tiene los ojos muy grandes y una cola mucho más larga y gruesa."
      },
      {
        "name": "Tirica",
        "text": "Otro gato manchado, aún menor que el margay."
      }
    ],
    "spottingTips": "Verlo sería un golpe de suerte. Caza de noche en el suelo, aunque también se mueve por la mañana y a última hora de la tarde: si estáis en la selva a esas horas, caminad despacio y en silencio, y no os acerquéis si aparece.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú"
    ],
    "funFacts": [
      "Es el felino más abundante en las áreas protegidas de la selva misionera, aunque está catalogado como Vulnerable en Argentina.",
      "Entre 2004 y 2018, las cámaras trampa de una zona que incluye el Parque Nacional Iguazú permitieron reconocer a más de 200 ocelotes por sus manchas."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "manchas",
      "amarillo"
    ],
    "imgCm": 105,
    "kg": 12
  },
  {
    "id": "jaguar",
    "num": 14,
    "commonName": "Yaguareté",
    "commonNameEn": "Jaguar",
    "scientificName": "Panthera onca",
    "category": "Carnívoros",
    "home": "iguazu",
    "zones": [
      "iguazu"
    ],
    "difficulty": "dificil",
    "see": 1,
    "size": {
      "measure": "Longitud total 1,7–2,1 m, cola incluida",
      "weight": "60–119 kg (machos mayores que hembras)",
      "compare": "Pesa más o menos como una persona adulta, y es el mayor felino de América"
    },
    "description": "Felino robusto y poderoso, de pelaje ocre dorado cubierto de rosetas negras. Es solitario y está en peligro crítico en Argentina, donde es Monumento Natural.",
    "distinguish": "Rosetas negras por todo el cuerpo, sobre un pelaje ocre dorado, y una complexión muy robusta. De cerca, muchas rosetas de los flancos llevan puntitos negros dentro, y las del leopardo no.",
    "others": [],
    "spottingTips": "Casi nadie lo ve: buscad más bien sus huellas en los caminos de tierra. Si apareciera, no os acerquéis ni corráis; mantened la calma y el grupo unido, alejaos despacio dejándole una salida y avisad a los guardaparques.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú (Ruta Nacional 101)",
      "Parque Nacional do Iguaçu (lado brasileño)"
    ],
    "funFacts": [
      "El censo de 2024 calculó entre 64 y 110 yaguaretés (media de 84) en el Corredor Verde de Misiones y Brasil: el doble de los 40 que quedaban en 2005, aunque algo menos que en el censo anterior.",
      "El dibujo de sus manchas es único, y así los científicos reconocen a cada ejemplar en las fotos de las cámaras trampa."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "manchas",
      "amarillo"
    ],
    "imgCm": 160,
    "kg": 89
  },
  {
    "id": "rufous-hornero",
    "num": 15,
    "commonName": "Hornero",
    "commonNameEn": "Rufous hornero",
    "scientificName": "Furnarius rufus",
    "category": "Aves",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 18–22 cm",
      "weight": "40–70 g",
      "compare": "Tan largo como el vencejo de cascada"
    },
    "description": "El ave nacional de Argentina: parda rojiza por encima, más clara por debajo, con la garganta blanquecina y la cola rojiza. Camina por el suelo buscando insectos y construye un nido de barro con forma de horno.",
    "distinguish": "Tonos canela lisos, garganta blanquecina y cola rojiza, sin copete. Anda por el suelo en lugar de cazar desde una rama. La pista definitiva es el nido, que no sale en el dibujo: una bola de barro con entrada lateral sobre un árbol, poste o edificio.",
    "others": [],
    "spottingTips": "En Buenos Aires, mirad el césped de los parques y los senderos de Costanera Sur, donde es muy habitual, y buscad sus hornos en ramas y postes. También aparece en las calles de Puerto Iguazú.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur",
      "Parques y plazas de Buenos Aires",
      "Puerto Iguazú (casco urbano)"
    ],
    "funFacts": [
      "La entrada del nido queda siempre a la izquierda o a la derecha. Con más de 12.000 fotos de ciudadanos se vio que influye el sitio: si el nido se apoya en algo por un lado, la puerta suele quedar en ese mismo lado.",
      "Las parejas cantan a dúo batiendo las alas, y el trino del macho es más rápido que el de la hembra."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "marron",
      "rojizo"
    ],
    "imgCm": 19,
    "kg": 0.055
  },
  {
    "id": "monk-parakeet",
    "num": 16,
    "commonName": "Cotorra",
    "commonNameEn": "Monk parakeet",
    "scientificName": "Myiopsitta monachus",
    "category": "Aves",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 28–33 cm",
      "weight": "Unos 80–120 g",
      "compare": "La misma cotorra argentina que vive en Madrid y Barcelona"
    },
    "description": "Loro verde brillante con la frente y el pecho grises, el pico anaranjado y la cola larga y puntiaguda. Vive siempre en grupo y arma mucho ruido.",
    "distinguish": "Frente, mejillas y pecho grises, en un loro verde de pico anaranjado y cola larga y puntiaguda. En las alas asoma algo de azul. Es el único loro autóctono de la ciudad de Buenos Aires.",
    "others": [
      {
        "name": "Ñanday",
        "text": "También se ve en Buenos Aires. Tiene la cabeza negra."
      }
    ],
    "spottingTips": "Guiaos por el griterío y buscad enormes nidos de palitos en lo alto de los árboles o en postes. Es muy común en todos los parques y plazas de la ciudad, incluidos los de Palermo.",
    "march": "",
    "whereToSee": [
      "Bosques de Palermo",
      "Parques y plazas de Buenos Aires",
      "Puerto Iguazú (más difícil)"
    ],
    "funFacts": [
      "Es uno de los dos únicos loros que no crían en huecos, sino en nidos de ramitas hechos por ellos; algunos nidos comunales llegan a pesar 200 kg.",
      "Cada pareja tiene su propia «habitación», con entrada independiente, dentro del nido colectivo."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "verde",
      "gris"
    ],
    "imgCm": 30,
    "kg": 0.1
  },
  {
    "id": "great-kiskadee",
    "num": 17,
    "commonName": "Benteveo común",
    "commonNameEn": "Great kiskadee",
    "scientificName": "Pitangus sulphuratus",
    "category": "Aves",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 25–28 cm",
      "weight": "53–71 g",
      "compare": "Más grande que un hornero"
    },
    "description": "Pájaro robusto y ruidoso, de vientre amarillo, dorso pardo y cabeza negra con una ancha ceja blanca. Come casi de todo: caza insectos al vuelo, atrapa pequeños vertebrados y hasta pesca.",
    "distinguish": "Cabeza negra con una ancha ceja blanca, garganta blanca y vientre amarillo vivo. El pico es negro y grueso, y las alas y la cola tienen los bordes rojizos.",
    "others": [
      {
        "name": "Benteveo mediano",
        "text": "Se le parece mucho y también vive en Iguazú, pero es claramente menor (16–18,5 cm). No tiene el pico tan grueso ni los bordes tan rojizos."
      }
    ],
    "spottingTips": "Aprended su grito de tres notas, «ben-te-veo», y buscad al dueño en una rama alta y despejada. Aparece en Costanera Sur, en parques de Buenos Aires y en Iguazú.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur",
      "Parques de Buenos Aires",
      "Parque Nacional Iguazú"
    ],
    "funFacts": [
      "Su nombre imita su canto: en Brasil es «bem-te-vi», y en algunas zonas de Argentina lo llaman «bichofeo».",
      "Se enfrenta a rapaces mucho mayores que él, lanzándose en picado contra ellas en pleno vuelo."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "amarillo",
      "marron",
      "negro",
      "blanco"
    ],
    "imgCm": 26,
    "kg": 0.062
  },
  {
    "id": "southern-lapwing",
    "num": 18,
    "commonName": "Tero común",
    "commonNameEn": "Southern lapwing",
    "scientificName": "Vanellus chilensis",
    "category": "Aves",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires",
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 32–38 cm",
      "weight": "Unos 260 g de media",
      "compare": "Más largo que una cotorra y sobre patas altas"
    },
    "description": "Ave gris parduzca de patas largas, con pecho y frente negros, vientre blanco y copete en la nuca. Es ruidosa y vigilante, y anda por céspedes, pastizales y orillas.",
    "distinguish": "Copete fino en la nuca, pecho negro y patas largas y rojizas: es la única limícola con copete de Sudamérica. En vuelo muestra una ancha franja blanca en las alas, el obispillo blanco y la cola negra.",
    "others": [],
    "spottingTips": "Buscadlo en céspedes y orillas abiertas: Costanera Sur, los parques de Buenos Aires y Laguna Nimez. Si grita y os sobrevuela, está defendiendo nido o pollos: alejaos.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur",
      "Parques de Buenos Aires",
      "Laguna Nimez, El Calafate",
      "Puerto Iguazú y Parque Nacional Iguazú"
    ],
    "funFacts": [
      "Esconde bajo las alas unos espolones óseos rojos, que usa para intimidar a rivales y enfrentarse a rapaces.",
      "Casi todos los teros viven todo el año en la misma zona, pero los del extremo sur se van a lugares más cálidos en invierno."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "gris",
      "negro",
      "blanco"
    ],
    "imgCm": 33,
    "kg": 0.26
  },
  {
    "id": "red-crested-cardinal",
    "num": 19,
    "commonName": "Cardenal común",
    "commonNameEn": "Red-crested cardinal",
    "scientificName": "Paroaria coronata",
    "category": "Aves",
    "home": "buenos-aires",
    "zones": [
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud 17–19 cm",
      "weight": "30–48 g",
      "compare": "Del tamaño de un hornero"
    },
    "description": "Pájaro gris por encima y blanco por debajo, con la cabeza, el copete y el babero de un rojo vivo. Busca semillas, frutos e insectos en el suelo, en pareja o en grupos pequeños.",
    "distinguish": "Cabeza, copete puntiagudo y babero de un rojo vivo, sobre un cuerpo gris por encima y blanco por debajo. Los jóvenes, que no salen en el dibujo, tienen la cabeza de un pardo anaranjado apagado.",
    "others": [
      {
        "name": "Cardenilla",
        "text": "También se ve en Costanera Sur. Tiene la garganta negra, el dorso más oscuro y el pico amarillo vivo."
      }
    ],
    "spottingTips": "En Costanera Sur, mirad el suelo y los arbustos junto a las lagunas, mejor al amanecer o al atardecer. Cuando se excita levanta el copete y es inconfundible.",
    "march": "También está en marzo: ese mes se vio en 2026 en Costanera Sur.",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur"
    ],
    "funFacts": [
      "Pese al nombre, no es pariente cercano de los cardenales norteamericanos: pertenece a la familia de las tangaras.",
      "Compitió en la votación de 1928 para elegir el ave nacional argentina, pero ganó el hornero."
    ],
    "kind": "pluma",
    "sizeClass": 1,
    "colours": [
      "rojizo",
      "gris",
      "blanco"
    ],
    "imgCm": 18,
    "kg": 0.039
  },
  {
    "id": "brazilian-guinea-pig",
    "num": 20,
    "commonName": "Cuis",
    "commonNameEn": "Brazilian Guinea Pig",
    "scientificName": "Cavia aperea",
    "category": "Mamíferos",
    "home": "buenos-aires",
    "zones": [
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud 26–32 cm, sin cola",
      "weight": "500–790 g",
      "compare": "Como un conejillo de Indias doméstico, en versión silvestre"
    },
    "description": "Pequeño roedor rechoncho, sin cola, de cabeza grande y pelaje pardo oliváceo jaspeado de negro. Vive en grupos entre pastos y matorrales densos.",
    "distinguish": "Una bolita sin cola, de cabeza grande, patas cortas y orejas pequeñas. El pelaje es pardo oliváceo, jaspeado de negro.",
    "others": [
      {
        "name": "Rata",
        "text": "Tiene una cola larga y bien visible."
      }
    ],
    "spottingTips": "En Costanera Sur, caminad despacio a primera hora o al final de la tarde y mirad los bordes de los senderos junto a las cortaderas: sale a pastar un momento y corre a cubrirse.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur (bordes de los senderos)"
    ],
    "funFacts": [
      "No cava madrigueras: recorre siempre los mismos carriles entre la vegetación.",
      "Las crías nacen tan desarrolladas que corren y comen alimento sólido casi desde el parto."
    ],
    "kind": "pelo",
    "sizeClass": 1,
    "colours": [
      "marron",
      "gris"
    ],
    "imgCm": 29,
    "kg": 0.645
  },
  {
    "id": "hilaires-turtle",
    "num": 21,
    "commonName": "Tortuga de laguna",
    "commonNameEn": "Hilaire's Side-necked Turtle",
    "scientificName": "Phrynops hilarii",
    "category": "Reptiles",
    "home": "buenos-aires",
    "zones": [
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Caparazón de hasta 40 cm",
      "weight": "Unos 5 kg, dato poco seguro",
      "compare": "Un caparazón del tamaño de una bandeja de horno pequeña"
    },
    "description": "Tortuga de agua dulce grande y aplanada, de caparazón oscuro con borde amarillo. Tiene la cabeza ancha, el hocico puntiagudo y dos barbillas bicolores bajo el mentón.",
    "distinguish": "Una franja negra que sale de la nariz, cruza el ojo y sigue hasta el cuello, y dos barbillas bicolores que cuelgan del mentón. El caparazón es oscuro, con el borde amarillo.",
    "others": [
      {
        "name": "Tortuga de cuello largo",
        "text": "También vive en Costanera Sur. Es menor (caparazón de hasta 28 cm), con la cabeza pequeña y puntiaguda y un cuello muy largo."
      }
    ],
    "spottingTips": "Mirad con prismáticos las orillas y los juncales de las lagunas de Costanera Sur en horas de sol, cuando salen a asolearse. En Palermo se ha visto en el Lago de Regatas.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur (lagunas)",
      "Lago de Regatas, Parque 3 de Febrero (Palermo)"
    ],
    "funFacts": [
      "Come peces, moluscos y anfibios, tanto larvas como adultos.",
      "Sus huevos son esféricos y la hembra los entierra en nidos excavados en la orilla."
    ],
    "kind": "escama",
    "sizeClass": 2,
    "colours": [
      "marron",
      "gris",
      "amarillo"
    ],
    "imgCm": 50,
    "kg": 5
  },
  {
    "id": "black-and-white-tegu",
    "num": 22,
    "commonName": "Lagarto overo",
    "commonNameEn": "Argentine black and white tegu",
    "scientificName": "Salvator merianae",
    "category": "Reptiles",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud total hasta 1,2–1,4 m, cola incluida (hembras hasta 1 m)",
      "weight": "Unos 5 kg de media, hasta 8 kg",
      "compare": "Un lagarto que, estirado, supera el metro"
    },
    "description": "El mayor de los tegus: un lagarto corpulento, negruzco, con bandas transversales de manchas amarillentas y blancas hasta la cola. Es diurno y come de todo: insectos, huevos, caracoles, peces, roedores y fruta.",
    "distinguish": "Cuerpo pesado y negruzco, con bandas de manchas blancas y amarillentas hasta la punta de la cola. Las crías, que no salen en el dibujo, llevan la cabeza y el cuello de color verde esmeralda.",
    "others": [
      {
        "name": "Iguana",
        "text": "Mucha gente llama así al lagarto overo, pero no lo es."
      }
    ],
    "spottingTips": "En Costanera Sur, buscadlo a pleno sol en los senderos o asoleándose a orillas de las lagunas, en las horas más cálidas. En Iguazú vive en el suelo de la selva. No lo acorraléis ni le deis comida: se defiende a coletazos y mordiscos.",
    "march": "Marzo es el final de su temporada: está activo de septiembre a abril y después pasa el invierno en madrigueras. Id en un día cálido y soleado.",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur (Sendero de los Lagartos)",
      "Parque Nacional Iguazú"
    ],
    "funFacts": [
      "Si lo atacan puede desprenderse de parte de la cola, que luego vuelve a crecer.",
      "En época de cría es capaz de generar parte de su propio calor, algo rarísimo entre los reptiles."
    ],
    "kind": "escama",
    "sizeClass": 3,
    "colours": [
      "negro",
      "blanco",
      "manchas"
    ],
    "imgCm": 120,
    "kg": 5
  },
  {
    "id": "coypu",
    "num": 23,
    "commonName": "Coipo",
    "commonNameEn": "Coypu / Nutria",
    "scientificName": "Myocastor coypus",
    "category": "Mamíferos",
    "home": "buenos-aires",
    "zones": [
      "buenos-aires"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 43–64 cm (+ cola 25–43 cm)",
      "weight": "4–10 kg",
      "compare": "Más o menos como un gato grande, con cola larga y redonda"
    },
    "description": "Roedor acuático robusto, de cabeza triangular y grandes incisivos anaranjados. En Argentina también lo llaman «nutria», aunque es un roedor.",
    "distinguish": "Grandes incisivos anaranjados y una cola larga, cilíndrica y casi sin pelo. El hocico es blanquecino, y el pelaje, pardo.",
    "others": [],
    "spottingTips": "Buscadlo a primera o última hora en las lagunas de Costanera Sur, nadando con solo parte de la cabeza y el lomo fuera del agua o comiendo sobre una plataforma de plantas. Es sobre todo nocturno y crepuscular, aunque a veces se mueve de día.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur (lagunas, como la Laguna de los Coipos)"
    ],
    "funFacts": [
      "Puede comer entre 1,2 y 1,7 kg de vegetales al día.",
      "La hembra tiene las mamas en los costados y puede amamantar a sus crías incluso dentro del agua."
    ],
    "kind": "pelo",
    "sizeClass": 2,
    "colours": [
      "marron"
    ],
    "imgCm": 75,
    "kg": 7
  },
  {
    "id": "anhinga",
    "num": 24,
    "commonName": "Aninga",
    "commonNameEn": "Anhinga",
    "scientificName": "Anhinga anhinga",
    "category": "Aves acuáticas",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 85 cm; envergadura 117 cm",
      "weight": "1,1–1,35 kg",
      "compare": "Larga como un biguá, pero con cuello de serpiente"
    },
    "description": "Ave pescadora de cuello larguísimo y fino, pico recto como una daga y cola larga. El macho es negro verdoso con plumas plateadas en las alas; la hembra, que es la del dibujo, tiene la cabeza y el cuello pardos.",
    "distinguish": "Cuello larguísimo y fino, pico recto como una daga y cola larga. El dibujo muestra una hembra, con la cabeza y el cuello pardos; el macho los tiene negros. Los dos llevan plumas plateadas en las alas.",
    "others": [
      {
        "name": "Biguá",
        "text": "Su pico acaba en gancho, y tiene el cuello y la cola más cortos. Ojo: el biguá joven también tiene el cuello pardo."
      }
    ],
    "spottingTips": "En Iguazú, mirad las rocas y ramas sobre el río desde las pasarelas; en Buenos Aires, los árboles junto a las lagunas de Costanera Sur. Suele posarse con las alas abiertas para secarse.",
    "march": "",
    "whereToSee": [
      "Reserva Ecológica Costanera Sur"
    ],
    "funFacts": [
      "Su plumaje se empapa por completo, lo que la ayuda a bucear pero la obliga a secarse al sol.",
      "En inglés la llaman también «snake bird», pájaro serpiente: al nadar solo asoman la cabeza y el cuello."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "negro",
      "marron"
    ],
    "imgCm": 75,
    "kg": 1.2
  },
  {
    "id": "capybara",
    "num": 25,
    "commonName": "Carpincho",
    "commonNameEn": "Capybara",
    "scientificName": "Hydrochoerus hydrochaeris",
    "category": "Mamíferos",
    "home": "buenos-aires",
    "zones": [
      "iguazu",
      "buenos-aires"
    ],
    "difficulty": "media",
    "see": 2,
    "size": {
      "measure": "Longitud 107–134 cm; altura 50–62 cm",
      "weight": "35–73 kg",
      "compare": "Tan largo como un perro grande, pero con cuerpo de barril"
    },
    "description": "El roedor más grande del mundo: cuerpo robusto, hocico cuadrado, pelaje pardo áspero y dedos unidos en parte por membranas. Es muy sociable y vive siempre cerca del agua.",
    "distinguish": "Enorme, con cuerpo de barril, hocico cuadrado y sin cola visible. El pelaje es pardo rojizo y áspero.",
    "others": [],
    "spottingTips": "Está más activo por la mañana y al anochecer; con calor se sumerge y solo asoman ojos, orejas y nariz. En Iguazú mirad las orillas desde las pasarelas del Circuito Superior, con suerte; cerca de Buenos Aires, la zona conocida es Nordelta (Tigre), mientras que en Costanera Sur es solo ocasional. Observadlo de lejos y sin darle comida.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú (Circuito Superior, ocasional)",
      "Nordelta y alrededores, en Tigre",
      "Costa de San Isidro",
      "Reserva Ecológica Costanera Sur (muy ocasional)"
    ],
    "funFacts": [
      "Puede aguantar unos 5 minutos bajo el agua para esconderse, y quizá hasta 10.",
      "Ante una amenaza da un grito parecido a un ladrido ronco y se zambulle en el agua."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "marron",
      "rojizo"
    ],
    "imgCm": 120,
    "kg": 54
  },
  {
    "id": "guanaco",
    "num": 26,
    "commonName": "Guanaco",
    "commonNameEn": "Guanaco",
    "scientificName": "Lama guanicoe",
    "category": "Mamíferos",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Altura 90–130 cm a los hombros",
      "weight": "90–140 kg",
      "compare": "Pesa como una o dos personas adultas"
    },
    "description": "Camélido salvaje y esbelto, de lomo pardo rojizo, vientre blanco y cabeza grisácea. Suele vivir en grupos familiares de un macho territorial con hembras y crías.",
    "distinguish": "Cuello y patas muy largos, sin cuernos ni joroba. El lomo es pardo rojizo, el vientre blanco y la cara gris.",
    "others": [],
    "spottingTips": "Atentos a la ventanilla en la estepa entre la Ruta 40 y El Chaltén, y conducid despacio. Es diurno y prefiere el terreno abierto y seco; no los alimentéis ni os acerquéis.",
    "march": "",
    "whereToSee": [
      "Tramo de estepa entre la RN40 y El Chaltén (RP23/RP41)",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Es el antepasado salvaje de la llama doméstica.",
      "Regula su temperatura con «ventanas térmicas», zonas de lana fina en los flancos que puede exponer o tapar."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "rojizo",
      "marron",
      "blanco"
    ],
    "imgCm": 150,
    "kg": 115
  },
  {
    "id": "andean-condor",
    "num": 27,
    "commonName": "Cóndor andino",
    "commonNameEn": "Andean condor",
    "scientificName": "Vultur gryphus",
    "category": "Rapaces",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud 1–1,3 m; envergadura unos 3 m",
      "weight": "7,7–15 kg",
      "compare": "Con las alas abiertas, más ancho que el largo de una cama"
    },
    "description": "Enorme carroñero de plumaje negro con una franja blanca en las alas, collar blanco y cabeza desnuda, con la mayor envergadura de todas las aves terrestres. El macho lleva cresta y es claramente mayor que la hembra.",
    "distinguish": "Collar blanco sobre un plumaje negro, cabeza desnuda y una gran franja blanca en las alas. El dibujo muestra un macho, con cresta; la hembra no la tiene. Los jóvenes, que no salen en el dibujo, son pardos y aún no lucen el collar blanco.",
    "others": [],
    "spottingTips": "En El Chaltén, subid al Mirador de los Cóndores (unos 45 minutos y 100 m de desnivel) y repasad con prismáticos los acantilados del valle del río de las Vueltas: aprovecha las corrientes que suben por las paredes para planear sin esfuerzo.",
    "march": "",
    "whereToSee": [
      "Mirador de los Cóndores (El Chaltén)",
      "Acantilados del valle del río de las Vueltas",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Un estudio con registradores de vuelo vio que solo aletean alrededor del 1 % del tiempo que pasan en el aire.",
      "Uno de los cóndores estudiados voló más de cinco horas y unos 172 km sin batir las alas ni una vez."
    ],
    "kind": "pluma",
    "sizeClass": 3,
    "colours": [
      "negro",
      "blanco"
    ],
    "imgCm": 100,
    "kg": 11.4
  },
  {
    "id": "upland-goose",
    "num": 28,
    "commonName": "Cauquén común",
    "commonNameEn": "Upland Goose",
    "scientificName": "Chloephaga picta",
    "category": "Aves acuáticas",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 60–75 cm",
      "weight": "Unos 3 kg",
      "compare": "Algo menor que un ganso doméstico"
    },
    "description": "Ganso patagónico que pasta en grupo sobre la hierba. Macho y hembra parecen especies distintas: él, que es el del dibujo, es blanco y gris, barrado de negro; ella es parda, con la cabeza marrón rojiza.",
    "distinguish": "El macho, que es el del dibujo, tiene la cabeza y el cuello blancos, barras negras en el pecho y los flancos y las patas negras. La hembra, que no sale en el dibujo, es parda y barrada, con la cabeza marrón rojiza y las patas amarillentas.",
    "others": [
      {
        "name": "Cauquén real (o de cabeza gris)",
        "text": "Se confunde sobre todo con la hembra. Es más pequeño, con la cabeza gris ceniza y el pecho rojizo; en esta especie, machos y hembras son iguales."
      }
    ],
    "spottingTips": "Mirad las praderas húmedas y las orillas con césped de Laguna Nimez, y los pastizales junto a las rutas de la estepa. Suele estar caminando y pastando, rara vez en el agua.",
    "march": "En marzo sigue en la Patagonia: cría allí de septiembre a abril y luego parte de la población va hacia el sur de la provincia de Buenos Aires.",
    "whereToSee": [
      "Reserva Laguna Nimez (El Calafate)",
      "Pastizales y orillas del Lago Argentino en El Calafate"
    ],
    "funFacts": [
      "El macho silba, mientras que la hembra emite un sonido grave y ronco.",
      "Un ejemplar seguido por satélite voló 1.485 km entre la provincia de Buenos Aires y Santa Cruz."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "blanco",
      "gris",
      "negro"
    ],
    "imgCm": 62,
    "kg": 3
  },
  {
    "id": "chilean-flamingo",
    "num": 29,
    "commonName": "Flamenco austral",
    "commonNameEn": "Chilean Flamingo",
    "scientificName": "Phoenicopterus chilensis",
    "category": "Aves acuáticas",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Altura 79–145 cm; envergadura 127–153 cm",
      "weight": "2,5–3,5 kg",
      "compare": "Puede ser tan alto como un niño de diez años, y pesa menos que un gato"
    },
    "description": "Flamenco de tono rosado pálido, con un rojo anaranjado en las alas y plumas de vuelo negras, que se ven sobre todo al volar. Filtra el alimento con un pico curvo, claro en la base y negro en la punta.",
    "distinguish": "Patas grisáceas con las articulaciones y los pies rosados: es lo que confirma la especie. El plumaje es rosa pálido, con las alas más encendidas, y el pico, curvo y negro en la punta. Los jóvenes, que no salen en el dibujo, son blanquecinos o grises, sin rosa.",
    "others": [],
    "spottingTips": "Recorred el sendero de Laguna Nimez, a 1 km del centro de El Calafate, y mirad también la orilla del Lago Argentino. Id temprano o al final de la tarde y llevad prismáticos.",
    "march": "Marzo es buen mes: el 29 de marzo de 2023 se contaron 230 flamencos en Laguna Nimez.",
    "whereToSee": [
      "Reserva Laguna Nimez (El Calafate)",
      "Costa del Lago Argentino en El Calafate"
    ],
    "funFacts": [
      "Es la especie de flamenco que vive más al sur.",
      "El color rosado se debe a los pigmentos de los organismos que come."
    ],
    "kind": "pluma",
    "sizeClass": 3,
    "colours": [
      "rosa"
    ],
    "imgCm": 85,
    "kg": 3
  },
  {
    "id": "black-necked-swan",
    "num": 30,
    "commonName": "Cisne de cuello negro",
    "commonNameEn": "Black-necked Swan",
    "scientificName": "Cygnus melancoryphus",
    "category": "Aves acuáticas",
    "home": "patagonia",
    "zones": [
      "buenos-aires",
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 5,
    "size": {
      "measure": "Longitud 102–124 cm",
      "weight": "3,5–6,7 kg",
      "compare": "Pesa más o menos como un gato grande"
    },
    "description": "Cisne de cuerpo blanco con cabeza y cuello negros, pico gris azulado y una llamativa carúncula roja en la base. Se alimenta de plantas sumergidas.",
    "distinguish": "Cabeza y cuello negros sobre un cuerpo blanco, y un bulto rojo en la base del pico. Los jóvenes, que no salen en el dibujo, son de un blanco sucio, con el cuello gris y el bulto pequeño.",
    "others": [
      {
        "name": "Cisne coscoroba",
        "text": "Podéis verlo en los mismos sitios. Posado es del todo blanco, también el cuello, y tiene el pico rojo."
      }
    ],
    "spottingTips": "Buscadlo nadando en aguas abiertas de Laguna Nimez, con la cabeza y el cuello sumergidos cuando come. En Buenos Aires, mirad las lagunas de Costanera Sur.",
    "march": "En marzo podéis verlo en Costanera Sur y en El Calafate. En 2026 se vio ese mes en la reserva, una vez en un grupo de 8.",
    "whereToSee": [
      "Reserva Laguna Nimez (El Calafate)",
      "Reserva Ecológica Costanera Sur (lagunas)"
    ],
    "funFacts": [
      "Es el más pequeño de los cisnes de su género.",
      "Las parejas suelen durar toda la vida."
    ],
    "kind": "pluma",
    "sizeClass": 3,
    "colours": [
      "blanco",
      "negro"
    ],
    "imgCm": 95,
    "kg": 5.1
  },
  {
    "id": "black-faced-ibis",
    "num": 31,
    "commonName": "Bandurria austral",
    "commonNameEn": "Black-faced Ibis",
    "scientificName": "Theristicus melanopis",
    "category": "Aves",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "facil",
    "see": 4,
    "size": {
      "measure": "Longitud 60–75 cm",
      "weight": "",
      "compare": "Tan larga como un brazo, con pico de hoz"
    },
    "description": "Ave robusta de cabeza y cuello ocres, corona canela, dorso gris y vientre negro, con un pico largo y curvo. Camina por los pastizales buscando invertebrados y pequeños vertebrados.",
    "distinguish": "Pico largo y curvo como una hoz, cabeza y cuello ocres, con la cara negra, y patas rojas. El dorso es gris y el vientre, negro.",
    "others": [
      {
        "name": "Bandurria de cuello claro (Theristicus caudatus)",
        "text": "Vive en regiones cálidas, no en la estepa patagónica, y luce grandes manchas blancas en las alas."
      }
    ],
    "spottingTips": "Buscadla caminando por la hierba húmeda de Laguna Nimez. A menudo la oiréis antes de verla, por su grito estridente; también se posa en árboles y acantilados.",
    "march": "Sigue presente a finales de marzo: se ha visto en Laguna Nimez un 27 de marzo y en El Calafate un 9 de abril. Es sobre todo residente de verano y migra al norte, aunque algunas pasan el invierno.",
    "whereToSee": [
      "Reserva Laguna Nimez (El Calafate)",
      "El Calafate y orillas del Lago Argentino"
    ],
    "funFacts": [
      "Anida en acantilados o en árboles.",
      "El nombre melanopis significa «cara negra» en griego."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "amarillo",
      "gris",
      "negro"
    ],
    "imgCm": 66
  },
  {
    "id": "lesser-rhea",
    "num": 32,
    "commonName": "Choique",
    "commonNameEn": "Lesser rhea (Darwin's rhea)",
    "scientificName": "Rhea pennata",
    "category": "Aves",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "media",
    "see": 4,
    "size": {
      "measure": "Altura 90–100 cm",
      "weight": "15–25 kg",
      "compare": "Pesa como un perro mediano o grande"
    },
    "description": "Gran ave corredora que no vuela, de plumaje pardo moteado de blanco, cuello largo y patas potentes. También se la llama ñandú petiso.",
    "distinguish": "Ave enorme que corre y no vuela, de cuello largo y fino y patas potentes. El plumaje es pardo grisáceo, con motas blancas que en el dibujo se ven sobre todo en la parte trasera. No hay otra ave corredora gigante en la estepa de esta ruta.",
    "others": [],
    "spottingTips": "Escudriñad la estepa desde el coche en los accesos a El Calafate y en la ruta a El Chaltén. De lejos puede pasar por un arbusto o un guanaco agachado: buscad el cuello fino y las dos patas. Pueden cruzar sin avisar, así que conducid despacio y no los persigáis ni alimentéis.",
    "march": "",
    "whereToSee": [
      "Ruta Provincial 5, hacia El Calafate",
      "Ruta de acceso a El Chaltén (RP23/RP41)",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "El macho incuba los huevos y cría solo a los pollos.",
      "Darwin había oído hablar de esta ave rara, pero cuando cazaron una la tomó por un ñandú joven: ya la habían cocinado y comido cuando cayó en la cuenta, y solo pudo salvar los restos."
    ],
    "kind": "pluma",
    "sizeClass": 3,
    "colours": [
      "gris",
      "marron"
    ],
    "imgCm": 95,
    "kg": 20
  },
  {
    "id": "culpeo-fox",
    "num": 33,
    "commonName": "Zorro colorado",
    "commonNameEn": "Culpeo",
    "scientificName": "Lycalopex culpaeus",
    "category": "Carnívoros",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 45–92 cm (+ cola 30–49 cm)",
      "weight": "3,4–14 kg",
      "compare": "Los mayores pesan como un perro mediano"
    },
    "description": "El mayor zorro de su género, de cabeza, orejas, cuello y patas rojizos y cola tupida, entre gris y rojiza, con la punta negra. Come casi de todo: liebres, roedores, aves, insectos, fruta y carroña.",
    "distinguish": "Cabeza, orejas, cuello y patas rojizos, con el mentón blanquecino. El lomo es gris jaspeado, y la cola, muy tupida, acaba en negro. Es un zorro grande.",
    "others": [],
    "spottingTips": "Vive en los bosques y pastizales del Parque Nacional Los Glaciares. En Argentina es sobre todo nocturno, así que mirad los bordes de camino al amanecer y al anochecer, y nunca le deis comida.",
    "march": "Su actividad alcanza el máximo entre el verano y el otoño, así que marzo es buen momento.",
    "whereToSee": [
      "Parque Nacional Los Glaciares",
      "Glaciar Perito Moreno",
      "Alrededores de El Chaltén"
    ],
    "funFacts": [
      "Cuanto más al sur vive, más grande tiende a ser.",
      "Ayuda a dispersar semillas a través de sus excrementos."
    ],
    "kind": "pelo",
    "sizeClass": 3,
    "colours": [
      "rojizo",
      "gris"
    ],
    "imgCm": 100,
    "kg": 8.7
  },
  {
    "id": "south-american-grey-fox",
    "num": 34,
    "commonName": "Zorro gris",
    "commonNameEn": "South American grey fox",
    "scientificName": "Lycalopex griseus",
    "category": "Carnívoros",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 42–68 cm (+ cola 30–36 cm)",
      "weight": "2–4 kg",
      "compare": "Pesa como un gato doméstico"
    },
    "description": "Zorro pequeño y ligero, de manto gris jaspeado, orejas grandes y cola larga y tupida. Vive en estepa, pastizal y bosque abierto y tolera bastante bien la presencia humana.",
    "distinguish": "Una mancha negra en el mentón y otra oscura en el muslo, en un zorro pequeño, gris y de orejas grandes. No os fiéis del color de las patas y la cabeza: en el dibujo se ven claras y grises, pero pueden tirar a rojizo.",
    "others": [],
    "spottingTips": "Vigilad las cunetas y claros de la ruta de acceso a El Chaltén y la zona del Perito Moreno. Es crepuscular y nocturno, aunque puede verse activo a cualquier hora; no lo alimentéis.",
    "march": "",
    "whereToSee": [
      "Glaciar Perito Moreno",
      "Ruta Provincial 23, junto a El Chaltén",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Fue introducido en Tierra del Fuego en 1951 para controlar a los conejos europeos.",
      "La pareja es monógama y mantiene su territorio durante todo el año."
    ],
    "kind": "pelo",
    "sizeClass": 2,
    "colours": [
      "gris"
    ],
    "imgCm": 82,
    "kg": 3
  },
  {
    "id": "black-chested-buzzard-eagle",
    "num": 35,
    "commonName": "Águila mora",
    "commonNameEn": "Black-chested buzzard-eagle",
    "scientificName": "Geranoaetus melanoleucus",
    "category": "Rapaces",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 62–70 cm; envergadura 1,5–2 m",
      "weight": "1,7–3,2 kg",
      "compare": "Su envergadura puede superar la altura de una persona"
    },
    "description": "Rapaz robusta de dorso gris oscuro, pecho negruzco y vientre claro. Caza sobre todo mamíferos medianos, y el conejo europeo introducido se ha vuelto una presa clave.",
    "distinguish": "Pecho negruzco, que contrasta con el vientre claro, y dorso gris. En vuelo es inconfundible por la silueta: alas largas y anchas y una cola tan corta que apenas asoma. Los jóvenes, que no salen en el dibujo, son pardos y muy estriados.",
    "others": [],
    "spottingTips": "Buscadla planeando sobre la estepa y las laderas de El Chaltén y en los caminos cercanos a El Calafate. Es más visible a media mañana y por la tarde, cuando aprovecha el viento de lomas y crestas.",
    "march": "",
    "whereToSee": [
      "Estepa y laderas de El Chaltén",
      "Camino a Lago Roca (El Calafate)",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Posada parece no tener cola, porque las alas cerradas la tapan casi por completo. En el dibujo asoma solo la punta.",
      "En un estudio, el conejo europeo, que no es de aquí, supuso el 44 % de sus presas."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "gris",
      "blanco",
      "negro"
    ],
    "imgCm": 65,
    "kg": 2.4
  },
  {
    "id": "magellanic-woodpecker",
    "num": 36,
    "commonName": "Carpintero gigante",
    "commonNameEn": "Magellanic woodpecker",
    "scientificName": "Campephilus magellanicus",
    "category": "Aves",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "media",
    "see": 3,
    "size": {
      "measure": "Longitud 36–45 cm",
      "weight": "276–369 g",
      "compare": "Pesa como una lata de refresco llena"
    },
    "description": "El mayor pájaro carpintero de Sudamérica, negro con una mancha blanca en las alas. El macho tiene la cabeza y la cresta rojo carmesí; la hembra, la cabeza negra con algo de rojo junto al pico.",
    "distinguish": "Un carpintero grande y negro, con cresta y una mancha blanca en las alas. El macho, que es el del dibujo, tiene toda la cabeza roja. La hembra, que no sale en el dibujo, la tiene negra, con algo de rojo junto al pico.",
    "others": [],
    "spottingTips": "Id despacio por los bosques de lenga y ñire de El Chaltén y escuchad: su tamborileo es un fuerte doble golpe. Se ha visto en el sendero al Mirador del Torre; si oís uno, buscad al resto de la familia.",
    "march": "Reside todo el año en estos bosques, así que en marzo sigue presente.",
    "whereToSee": [
      "Sendero al Mirador del Torre (El Chaltén)",
      "Bosques de lenga y ñire de El Chaltén",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Vive en grupos estables de 2 a 4 aves, y los jóvenes se quedan con sus padres dos o tres años.",
      "El cráneo de los pájaros carpinteros no amortigua los golpes, como se creía: un estudio de 2022 con otras especies vio que funciona como un martillo rígido."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "negro",
      "rojizo"
    ],
    "imgCm": 36,
    "kg": 0.32
  },
  {
    "id": "torrent-duck",
    "num": 37,
    "commonName": "Pato de los torrentes",
    "commonNameEn": "Torrent Duck",
    "scientificName": "Merganetta armata",
    "category": "Aves acuáticas",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "dificil",
    "see": 2,
    "size": {
      "measure": "Longitud 40–46 cm",
      "weight": "315–480 g",
      "compare": "Más pequeño que un pato doméstico: pesa menos de medio kilo"
    },
    "description": "Pato esbelto de pico rojo que vive en los rápidos de los ríos de montaña. El macho tiene la cabeza blanca con líneas negras, el pecho negro y el vientre rojizo; la hembra es gris por encima y canela por debajo.",
    "distinguish": "Pico y patas rojos y cuerpo esbelto, sobre una roca en plena corriente. El macho, que es el del dibujo, tiene la cabeza blanca con líneas negras, el pecho negro y el vientre rojizo. La hembra, que no sale en el dibujo, es gris por encima y de color canela desde la garganta hasta el vientre.",
    "others": [],
    "spottingTips": "En El Chaltén, revisad con prismáticos las rocas que asoman en los rápidos del río Fitz Roy y otros ríos torrentosos. Defiende siempre el mismo tramo, así que preguntad a los guardaparques. Miradlo desde el sendero, sin acercaros a la orilla.",
    "march": "Está en marzo: entre el 13 y el 27 de marzo de 2017 se anillaron cinco en ríos de la zona de El Chaltén.",
    "whereToSee": [
      "Río Fitz Roy (El Chaltén)",
      "Río Blanco y río Túnel (zona de El Chaltén)",
      "Chorrillo del Salto (El Chaltén, muy rara vez)"
    ],
    "funFacts": [
      "Usa su cola rígida como timón entre los rápidos.",
      "Un censo de 2016 en cuatro ríos de la zona de El Chaltén encontró solo cinco ejemplares."
    ],
    "kind": "pluma",
    "sizeClass": 2,
    "colours": [
      "blanco",
      "gris",
      "negro",
      "rojizo"
    ],
    "imgCm": 42,
    "kg": 0.4
  },
  {
    "id": "south-andean-huemul",
    "num": 38,
    "commonName": "Huemul",
    "commonNameEn": "South Andean huemul",
    "scientificName": "Hippocamelus bisulcus",
    "category": "Mamíferos",
    "home": "patagonia",
    "zones": [
      "patagonia"
    ],
    "difficulty": "dificil",
    "see": 2,
    "size": {
      "measure": "Altura hasta 1 m a la cruz",
      "weight": "Hasta 90–100 kg",
      "compare": "A la cruz, llega más o menos a la cintura de una persona"
    },
    "description": "Ciervo robusto de patas cortas y pelaje pardo, en peligro de extinción y exclusivo de los Andes del sur de Argentina y Chile. Solo el macho tiene astas, en forma de Y, y la cara más oscura, sobre todo el hocico.",
    "distinguish": "Ciervo robusto, de patas cortas y pelaje pardo. El macho, que es el del dibujo, tiene astas en forma de Y y la cara más oscura, sobre todo el hocico; la hembra no tiene astas.",
    "others": [],
    "spottingTips": "Las mejores opciones están en los senderos de El Chaltén y la ruta a Lago del Desierto; es de hábitos diurnos, así que id atentos durante toda la caminata. Si aparece uno, quedaos quietos y en silencio, guardad distancia, no lo sigáis y avisad al guardaparque.",
    "march": "Marzo cae en plena época de celo, que va de febrero a mayo.",
    "whereToSee": [
      "Senderos de la Zona Norte de Los Glaciares (El Chaltén)",
      "Ruta de El Chaltén a Lago del Desierto",
      "Reserva Provincial Lago del Desierto"
    ],
    "funFacts": [
      "Aparece en el escudo de Chile y en Argentina es Monumento Natural desde 1996.",
      "De 90 avistamientos de huemules en la zona de El Chaltén, los expertos calcularon que correspondían a solo 10 o 15 animales."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "marron"
    ],
    "imgCm": 145,
    "kg": 95
  },
  {
    "id": "puma",
    "num": 39,
    "commonName": "Puma",
    "commonNameEn": "Puma",
    "scientificName": "Puma concolor",
    "category": "Carnívoros",
    "home": "patagonia",
    "zones": [
      "iguazu",
      "patagonia"
    ],
    "difficulty": "dificil",
    "see": 1,
    "size": {
      "measure": "Longitud 0,9–1,5 m (+ cola 63–96 cm)",
      "weight": "29–64 kg (hembra); 36–120 kg (macho)",
      "compare": "Los machos grandes pesan más que una persona adulta"
    },
    "description": "Gran felino esbelto de color liso, entre amarillento y pardo grisáceo, con garganta y pecho blanquecinos. Es solitario, mayormente nocturno y el mayor depredador de la Patagonia.",
    "distinguish": "Pelaje liso, sin manchas en el adulto, y una cola larguísima, un tercio del largo total, con la punta negra. La garganta y el pecho son blanquecinos.",
    "others": [],
    "spottingTips": "Verlo es cuestión de suerte: no lo busquéis ni os acerquéis. Si os cruzáis con uno, no corráis ni le deis la espalda, mantened la vista en él y a los niños cerca; si se muestra agresivo, levantad los brazos y gritad, y avisad al guardaparque.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Los Glaciares (se ha visto en el sendero Chorrillo del Salto)",
      "Parque Nacional Iguazú"
    ],
    "funFacts": [
      "Puede cazar unas 48 presas grandes al año y esconde las sobras bajo hojas y ramas para volver a comer.",
      "Emite siseos, gruñidos, ronroneos y gritos, y los cachorros llaman a su madre con silbidos."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "marron",
      "amarillo"
    ],
    "imgCm": 190,
    "kg": 66
  }
];

export const animals: Animal[] = cards.map((c) => ({ ...c, image: art[c.id] }));
export const animalById: Record<string, Animal> = Object.fromEntries(animals.map((a) => [a.id, a]));
