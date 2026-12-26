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
    "distinguish": "Se distingue del aguará popé (el mapache de la zona) por su hocico afilado, su cola larga y sus hábitos diurnos; el aguará popé tiene un antifaz negro, cuerpo rechoncho y sale sobre todo del atardecer a la mañana.",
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
    "distinguish": "El otro tucán grande de Misiones, el tucán pico verde, es más pequeño (42–48 cm), con el pico verdoso y la garganta y el pecho amarillos con rojo debajo. Si el pico es naranja y la garganta blanca, es el tucán grande.",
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
    "distinguish": "La urraca azul, también citada en Misiones, es algo mayor (38–40 cm), azul por todo el cuerpo salvo cabeza y pecho negros, y de ojos oscuros. La urraca común tiene el vientre y la punta de la cola claros y el ojo amarillo.",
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
    "distinguish": "Las golondrinas suelen tener la cola más ahorquillada y se posan en cables o ramas; el vencejo pasa mucho más tiempo volando y solo se agarra a paredes verticales. Una silueta oscura que entra en la cascada es la mejor pista.",
    "spottingTips": "Id temprano, cuando las bandadas salen a comer, o quedaos hasta el atardecer, cuando vuelven a dormir tras el agua. Buscad siluetas oscuras contra la espuma y rocas mojadas con aves agarradas, siempre desde la pasarela.",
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
    "distinguish": "Los dos «cuernitos» negros y la cara bordeada de blanco lo delatan. El coatí también trepa, pero tiene el hocico largo y la cola anillada.",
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
      "weight": "Muy variable; se citan 23–65 kg en cautividad",
      "compare": "Los adultos suelen ser más largos que la altura de una persona"
    },
    "description": "Caimán robusto de color verde oliva claro, con el hocico corto y muy ancho que le da su otro nombre, yacaré ñato. Prefiere aguas dulces tranquilas y come desde caracoles hasta peces, aves y pequeños mamíferos.",
    "distinguish": "El yacaré negro tiene el hocico más estrecho y alargado y manchas oscuras bien definidas en la mandíbula inferior. En el overo, el hocico es corto y ancho.",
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
    "description": "Ardilla de color oliváceo, vientre gris o crema y cola larga y frondosa. Es diurna, muy arborícola y casi siempre solitaria.",
    "distinguish": "Es la ardilla nativa de la selva misionera. La que podríais ver en el Jardín Botánico de Buenos Aires es otra: la ardilla de panza roja, asiática e introducida, de vientre rojizo.",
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
    "distinguish": "La paca es mucho más pesada (7–15 kg), nocturna y con hileras de manchas blancas. El cuis es bastante más pequeño (26–32 cm), rechoncho y de patas cortas.",
    "spottingTips": "Caminad en silencio por el Sendero Macuco a primera hora o al final de la tarde, que es cuando está más activo, y mirad el suelo entre la hojarasca. Es tímido y huye a toda velocidad.",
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
    "description": "Ciervo de selva robusto y de color rojizo, con la frente muy oscura y la garganta blanquecina. Solo el macho lleva astas, rectas y sin ramificar, y casi siempre va sola.",
    "distinguish": "La corzuela enana es claramente más pequeña, de rojo más intenso y patas muy oscuras. La corzuela parda es pardo grisácea, de vientre claro, y poco frecuente en la selva.",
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
    "description": "Zorro compacto de pelo corto y oscuro, a menudo con una banda negra en el lomo y las patas y la punta de la cola casi negras. Vive en pareja estable, a veces con sus juveniles.",
    "distinguish": "Se parece al zorro gris pampeano, pero es más robusto, con hocico y orejas más cortos, patas oscuras y cola más corta y menos voluminosa.",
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
    "distinguish": "El pecarí labiado, la otra especie de la selva misionera, es mayor y más oscuro, tiene una banda blanca en la mandíbula en lugar de collar y forma manadas mucho más grandes.",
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
    "distinguish": "El adulto es inconfundible por su tamaño y su trompa. Las crías son pardas con rayas y manchas claras, que pierden hacia los siete u ocho meses.",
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
    "distinguish": "El margay parece un ocelote en pequeño, pero tiene ojos muy grandes y una cola mucho más larga y gruesa; el tirica es aún menor. El yaguareté es muchísimo más grande y luce rosetas.",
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
    "description": "Felino robusto y poderoso, de pelaje ocre dorado cubierto de rosetas negras con puntitos en su interior. Es solitario y está en peligro crítico en Argentina, donde es Monumento Natural.",
    "distinguish": "El puma, el otro gran felino de Iguazú, es de color liso, sin manchas. El ocelote también es manchado, pero mucho más pequeño: no pasa de unos 18 kg.",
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
    "description": "El ave nacional de Argentina: parda rojiza por encima, más clara por debajo, con la garganta blanquecina y la cola corta. Camina por el suelo buscando insectos y construye un nido de barro con forma de horno.",
    "distinguish": "Es un ave de tonos canela lisos, sin copete ni antifaz, que anda por el suelo en lugar de cazar desde una rama. La pista definitiva es el nido: una bola de barro con entrada lateral sobre un árbol, poste o edificio.",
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
      "weight": "Unos 80–120 g, según la fuente",
      "compare": "La misma cotorra argentina que vive en Madrid y Barcelona"
    },
    "description": "Loro verde brillante con la frente y el pecho grises, el pico anaranjado y la cola larga y puntiaguda. Vive siempre en grupo y arma mucho ruido.",
    "distinguish": "En Buenos Aires hay otros loros, escapados o liberados, pero la cotorra es el único autóctono de la ciudad. Fijaos en la frente y el pecho grises; el ñanday, que también se ve en la ciudad, tiene la cabeza negra.",
    "spottingTips": "Guiaos por el griterío y buscad enormes nidos de palitos en lo alto de los árboles o en postes. Es muy común en todos los parques y plazas de la ciudad, incluidos los de Palermo.",
    "march": "",
    "whereToSee": [
      "Bosques de Palermo",
      "Parques y plazas de Buenos Aires",
      "Puerto Iguazú (menos citada)"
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
    "distinguish": "En Iguazú se parece mucho al benteveo mediano (Myiozetetes similis), que es claramente menor (16–18,5 cm). Fijaos en el tamaño, el pico negro grueso y los bordes rojizos de alas y cola del benteveo común.",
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
    "distinguish": "Es la única limícola con copete de Sudamérica. En vuelo muestra una ancha franja blanca en las alas, el obispillo blanco y la cola negra.",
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
    "distinguish": "La cardenilla, que también se ve en Costanera Sur, tiene la garganta negra, el dorso más oscuro y el pico amarillo vivo. Los jóvenes del cardenal común tienen la cabeza de un pardo anaranjado apagado, no roja.",
    "spottingTips": "En Costanera Sur, mirad el suelo y los arbustos junto a las lagunas, mejor al amanecer o al atardecer. Cuando se excita levanta el copete y es inconfundible.",
    "march": "Presente en marzo: hay registros de marzo de 2026 en Costanera Sur.",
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
    "distinguish": "Es mucho más pequeño que el coipo, no tiene cola y sus incisivos son blancos, no anaranjados. Una rata tiene cola larga; el cuis parece una bolita sin ella.",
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
      "weight": "Sin dato fiable; se citan unos 5 kg",
      "compare": "Un caparazón del tamaño de una bandeja de horno pequeña"
    },
    "description": "Tortuga de agua dulce grande y aplanada, de caparazón oscuro con borde amarillo. Tiene la cabeza ancha, el hocico puntiagudo y dos barbillas bicolores bajo el mentón.",
    "distinguish": "En Costanera Sur también viven la tortuga pintada y la de cuello largo. Fijaos en la cabeza: en esta, una franja negra sale de la nariz, cruza el ojo y sigue hasta el cuello, blanco o crema por debajo, y del mentón cuelgan dos barbillas.",
    "spottingTips": "Mirad con prismáticos las orillas y los juncales de las lagunas de Costanera Sur en horas de sol, cuando salen a asolearse. En Palermo hay registros en el Lago de Regatas.",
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
      "verde",
      "marron",
      "gris"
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
      "weight": "Unos 5 kg de media; se citan hasta 8 kg",
      "compare": "Un lagarto que, estirado, supera el metro"
    },
    "description": "El mayor de los tegus: un lagarto corpulento, negruzco, con bandas transversales de manchas amarillentas y blancas hasta la cola. Es diurno y come de todo: insectos, huevos, caracoles, peces, roedores y fruta.",
    "distinguish": "Mucha gente lo confunde con una iguana, pero no lo es. Fijaos en el cuerpo pesado con bandas de manchas claras; las crías llevan la cabeza y el cuello verde esmeralda.",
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
    "distinguish": "La cola larga y cilíndrica lo separa del carpincho, que es mucho mayor y no tiene cola visible, y del cuis, que no llega al kilo y vive en tierra entre los pastos.",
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
    "description": "Ave pescadora de cuello larguísimo y fino, pico recto como una daga y cola larga. El macho es negro verdoso con plumas plateadas en las alas; la hembra tiene cabeza y cuello pardos claros.",
    "distinguish": "La ilustración muestra una HEMBRA, de cuello pardo; el macho lo tiene negro. El biguá se le parece, pero su pico acaba en gancho y su cuello y su cola son más cortos; ojo, porque el biguá joven también tiene el cuello pardo.",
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
    "distinguish": "El coipo también es un roedor acuático y pardo, pero pesa como mucho unos 10 kg y tiene una cola larga y cilíndrica; el carpincho es enorme y no se le ve la cola.",
    "spottingTips": "Está más activo por la mañana y al anochecer; con calor se sumerge y solo asoman ojos, orejas y nariz. En Iguazú mirad las orillas desde las pasarelas del Circuito Superior, con suerte; cerca de Buenos Aires, la zona conocida es Nordelta (Tigre), mientras que en Costanera Sur es solo ocasional. Observadlo de lejos y sin darle comida.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Iguazú (Circuito Superior, ocasional)",
      "Nordelta y alrededores, en Tigre",
      "Costa de San Isidro",
      "Reserva Ecológica Costanera Sur (muy ocasional)"
    ],
    "funFacts": [
      "Puede aguantar unos 5 minutos bajo el agua para esconderse; alguna fuente llega a citar 10.",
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
    "distinguish": "Cuello y patas muy largos, sin cuernos ni joroba: nada que ver con el huemul, un ciervo robusto y de patas cortas que vive en bosque y ladera, no en la estepa abierta.",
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
    "description": "Enorme carroñero de plumaje negro, collar blanco y cabeza desnuda, con la mayor envergadura de todas las aves terrestres. El macho lleva cresta y es claramente mayor que la hembra.",
    "distinguish": "Frente al águila mora, es mucho más grande y oscuro por debajo, con collar blanco en el adulto; el águila tiene el vientre claro y una cola cortísima en cuña. Ojo con los cóndores jóvenes, que son pardos y aún no lucen el collar blanco.",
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
    "description": "Ganso patagónico que pasta en grupo sobre la hierba. Macho y hembra parecen especies distintas: él tiene cabeza y cuello blancos; ella es parda, con la cabeza marrón rojiza.",
    "distinguish": "El macho tiene las patas negras y la hembra, amarillentas. El cauquén real, o de cabeza gris, es más pequeño, con la cabeza gris ceniza y el pecho rojizo, y en él ambos sexos son iguales.",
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
    "description": "Flamenco de tono rosado pálido, con rojo en las alas y plumas de vuelo negras. Filtra el alimento con un pico curvo, claro en la base y negro en la punta.",
    "distinguish": "Inconfundible en Laguna Nimez. Para confirmar la especie, mirad las patas: son grisáceas, con las articulaciones y los pies rosados o rojos. Los jóvenes son blanquecinos o grises, sin rosa.",
    "spottingTips": "Recorred el sendero de Laguna Nimez, a 1 km del centro de El Calafate, y mirad también la orilla del Lago Argentino. Id temprano o al final de la tarde y llevad prismáticos.",
    "march": "Marzo es buen mes: hay un registro de 230 flamencos en Laguna Nimez el 29 de marzo de 2023.",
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
    "distinguish": "El cuello negro lo separa del coscoroba, el otro cisne que podéis ver en los mismos sitios. Los jóvenes son de un blanco sucio, con el cuello gris y la carúncula pequeña.",
    "spottingTips": "Buscadlo nadando en aguas abiertas de Laguna Nimez, con la cabeza y el cuello sumergidos cuando come. En Buenos Aires, mirad las lagunas de Costanera Sur.",
    "march": "En marzo podéis verlo en los dos extremos del viaje: hay registros en Costanera Sur de marzo de 2026, uno de ellos de 8 aves.",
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
    "distinguish": "El pico curvo, el cuello ocre y las patas rojas la hacen inconfundible en la estepa. Su pariente de cuello claro (Theristicus caudatus) vive en regiones cálidas y luce grandes manchas blancas en las alas.",
    "spottingTips": "Buscadla caminando por la hierba húmeda de Laguna Nimez. A menudo la oiréis antes de verla, por su grito estridente; también se posa en árboles y acantilados.",
    "march": "Sigue presente a finales de marzo: hay registros en Laguna Nimez el 27 de marzo de 2024 y en El Calafate el 9 de abril. Es sobre todo residente de verano y migra al norte, aunque algunas pasan el invierno.",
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
    "distinguish": "Es la única ave corredora gigante que esperar en la estepa de esta ruta. De lejos puede pasar por un arbusto o un guanaco agachado: buscad el cuello fino y las dos patas.",
    "spottingTips": "Escudriñad la estepa desde el coche en los accesos a El Calafate y en la ruta a El Chaltén. Pueden cruzar sin avisar, así que conducid despacio y no los persigáis ni alimentéis.",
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
    "description": "El mayor zorro de su género, de cabeza, orejas, cuello y patas rojizos y cola gris y tupida con la punta negra. Come casi de todo: liebres, roedores, aves, insectos, fruta y carroña.",
    "distinguish": "Frente al zorro gris, es bastante más grande y rojizo, con el mentón blanquecino. El gris es menudo (2–4 kg), de manto gris jaspeado y con una mancha negra en el mentón.",
    "spottingTips": "Está citado en los bosques y pastizales del Parque Nacional Los Glaciares. En Argentina es sobre todo nocturno, así que mirad los bordes de camino al amanecer y al anochecer, y nunca le deis comida.",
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
    "distinguish": "Más pequeño y gris que el zorro colorado; fijaos en la mancha negra del mentón y en la mancha oscura del muslo. Las patas rojizas no bastan para distinguirlos, porque ambos las tienen.",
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
    "distinguish": "En vuelo es inconfundible por la silueta: alas largas y anchas y una cola tan corta que apenas asoma. El cóndor es mucho mayor y oscuro por debajo; los jóvenes de águila mora son pardos y muy estriados.",
    "spottingTips": "Buscadla planeando sobre la estepa y las laderas de El Chaltén y en los caminos cercanos a El Calafate. Es más visible a media mañana y por la tarde, cuando aprovecha el viento de lomas y crestas.",
    "march": "",
    "whereToSee": [
      "Estepa y laderas de El Chaltén",
      "Camino a Lago Roca (El Calafate)",
      "Parque Nacional Los Glaciares"
    ],
    "funFacts": [
      "Posada parece no tener cola, porque las alas cerradas la tapan casi por completo.",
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
    "distinguish": "Un carpintero grande, negro y con cresta en un bosque de lengas no deja dudas. Si toda la cabeza es roja, es macho; si es negra, hembra o joven.",
    "spottingTips": "Id despacio por los bosques de lenga y ñire de El Chaltén y escuchad: su tamborileo es un fuerte doble golpe. Hay registros en el sendero al Mirador del Torre; si oís uno, buscad al resto de la familia.",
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
    "description": "Pato esbelto de pico rojo que vive en los rápidos de los ríos de montaña. El macho tiene la cabeza blanca con líneas negras; la hembra es gris por encima y canela por debajo.",
    "distinguish": "Lo delata el lugar: un pato pequeño de pico rojo sobre una roca en plena corriente. El macho es blanco y negro en la cabeza, y la hembra tiene la garganta, el pecho y el vientre canela.",
    "spottingTips": "En El Chaltén, revisad con prismáticos las rocas que asoman en los rápidos del río Fitz Roy y otros ríos torrentosos. Defiende siempre el mismo tramo, así que preguntad a los guardaparques. Miradlo desde el sendero, sin acercaros a la orilla.",
    "march": "Está en marzo: entre el 13 y el 27 de marzo de 2017 se anillaron cinco en ríos de la zona de El Chaltén.",
    "whereToSee": [
      "Río Fitz Roy (El Chaltén)",
      "Río Blanco y río Túnel (zona de El Chaltén)",
      "Chorrillo del Salto (El Chaltén, registro aislado)"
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
      "negro"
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
    "description": "Ciervo robusto de patas cortas y pelaje pardo, en peligro de extinción y exclusivo de los Andes del sur de Argentina y Chile. Solo el macho tiene astas, en forma de Y, y una máscara negra en la cara.",
    "distinguish": "Es el ciervo nativo de estos bosques y laderas. El guanaco tiene cuello y patas larguísimos, no lleva astas y prefiere la estepa abierta.",
    "spottingTips": "Las mejores opciones están en los senderos de El Chaltén y la ruta a Lago del Desierto; es de hábitos diurnos, así que id atentos durante toda la caminata. Si aparece uno, quedaos quietos y en silencio, guardad distancia, no lo sigáis y avisad al guardaparque.",
    "march": "Marzo cae en plena época de celo, que va de febrero a mayo.",
    "whereToSee": [
      "Senderos de la Zona Norte de Los Glaciares (El Chaltén)",
      "Ruta de El Chaltén a Lago del Desierto",
      "Reserva Provincial Lago del Desierto"
    ],
    "funFacts": [
      "Aparece en el escudo de Chile y en Argentina es Monumento Natural desde 1996.",
      "De 90 registros de huemules en la zona de El Chaltén, los expertos calcularon que correspondían a solo 10 o 15 animales."
    ],
    "kind": "pelo",
    "sizeClass": 4,
    "colours": [
      "marron",
      "gris"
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
    "distinguish": "Pelaje liso sin manchas en el adulto y cola larguísima, un tercio del largo total, con la punta negra. En Iguazú, el yaguareté es moteado; en la Patagonia, los zorros son mucho menores y de hocico fino.",
    "spottingTips": "Verlo es cuestión de suerte: no lo busquéis ni os acerquéis. Si os cruzáis con uno, no corráis ni le deis la espalda, mantened la vista en él y a los niños cerca; si se muestra agresivo, levantad los brazos y gritad, y avisad al guardaparque.",
    "march": "",
    "whereToSee": [
      "Parque Nacional Los Glaciares (citado en el sendero Chorrillo del Salto)",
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
