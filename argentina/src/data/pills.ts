import type { ZoneId } from "./types";

export type Pill = { id: string; zone: ZoneId; title: string; text: string; where: string; quiz: { q: string; options: string[]; answer: number } };

/** Twenty-second stories. Sources: argentina/docs/fuentes-viaje.md. */
export const pills: Pill[] = [
  {
    "id": "cabeza-de-vaca-canoas",
    "zone": "iguazu",
    "title": "Un conquistador con canoas a cuestas",
    "text": "En enero de 1542, Álvar Núñez Cabeza de Vaca bajaba el Iguazú, «agua grande» en guaraní, en canoas compradas a los indígenas. De pronto oyó las cataratas. Su escribano anotó que el golpe del agua «de muy lejos se oye»; tuvieron que sacar las canoas y cargarlas más de media legua a pulso.",
    "where": "Desde cualquier pasarela, cuando empecéis a oír el estruendo.",
    "quiz": {
      "q": "¿Cómo salvaron las cataratas Cabeza de Vaca y los suyos?",
      "options": [
        "Construyendo un puente",
        "Cargando las canoas por tierra",
        "Dando media vuelta"
      ],
      "answer": 1
    }
  },
  {
    "id": "leyenda-naipi-taroba",
    "zone": "iguazu",
    "title": "Naipí, Tarobá y la serpiente celosa",
    "text": "Cuenta la leyenda guaraní que Naipí, prometida a la serpiente M'Boi, huyó en canoa con Tarobá. Furioso, M'Boi partió el río en dos y creó las cataratas. A ella la convirtió en roca; a él, en árbol o palmera, según quién lo cuente: siempre a la vista, nunca juntos.",
    "where": "Desde el lado brasileño, mirando rocas y palmeras.",
    "quiz": {
      "q": "Según la leyenda, ¿en qué se convirtió Naipí?",
      "options": [
        "En arcoíris",
        "En pájaro",
        "En roca"
      ],
      "answer": 2
    }
  },
  {
    "id": "tierra-roja-lava",
    "zone": "iguazu",
    "title": "La lava que tiñe las zapatillas",
    "text": "Las cataratas caen por escalones de lava: coladas de basalto de hace más de cien millones de años, cuando se rompía Gondwana. Esa roca, rica en hierro, se altera con calor y lluvia y forma óxidos rojizos, un proceso emparentado con la herrumbre. Vuestras zapatillas se llevarán un recuerdo.",
    "where": "En los senderos de tierra y los paredones negros.",
    "quiz": {
      "q": "¿Qué elemento da el color rojo a la tierra?",
      "options": [
        "Hierro",
        "Cobre",
        "Azufre"
      ],
      "answer": 0
    }
  },
  {
    "id": "vencejos-tras-el-agua",
    "zone": "iguazu",
    "title": "Los que duermen detrás del agua",
    "text": "Esas siluetas oscuras que se lanzan contra la cascada no se han vuelto locas: vuelven a casa. El vencejo de cascada atraviesa el agua a toda velocidad y anida en la roca mojada de detrás, donde pocos depredadores pueden seguirlo. Por algo aparece en el logo del Parque Nacional Iguazú.",
    "where": "Junto a cualquier salto, y en el logo del parque.",
    "quiz": {
      "q": "¿Dónde hace el nido el vencejo de cascada?",
      "options": [
        "En las palmeras",
        "En la roca, tras el agua",
        "En los tejados"
      ],
      "answer": 1
    }
  },
  {
    "id": "victoria-aguirre-camino",
    "zone": "iguazu",
    "title": "La turista que pagó el camino",
    "text": "En 1901 un barco de turistas llegó hasta aquí y se quedó sin ver las cataratas: no había camino. Entre ellos viajaba Victoria Aguirre, que donó dinero para abrirlo. El pueblo se llamó durante años Puerto Aguirre. Al año siguiente, el paisajista Carlos Thays ya proyectaba el futuro parque nacional.",
    "where": "Paseando por Puerto Iguazú, el antiguo Puerto Aguirre.",
    "quiz": {
      "q": "¿Qué financió Victoria Aguirre?",
      "options": [
        "Un hotel",
        "Un barco de vapor",
        "El camino a las cataratas"
      ],
      "answer": 2
    }
  },
  {
    "id": "santos-dumont-caballo",
    "zone": "iguazu",
    "title": "El aviador que fue a caballo",
    "text": "En abril de 1916, el pionero de la aviación Alberto Santos Dumont vio las cataratas y se indignó: el lado brasileño tenía dueño particular. Cabalgó seis días y unos 300 kilómetros, siguió en coche y tren hasta Curitiba y pidió la expropiación al gobernador. En julio, la zona era de utilidad pública.",
    "where": "Lado brasileño: su estatua está en el parque.",
    "quiz": {
      "q": "¿Qué quería conseguir Santos Dumont?",
      "options": [
        "Que las cataratas fueran públicas",
        "Construir un aeródromo",
        "Comprar el terreno"
      ],
      "answer": 0
    }
  },
  {
    "id": "yerba-mate-secreto",
    "zone": "iguazu",
    "title": "El secreto perdido de la yerba",
    "text": "Los guaraníes ya tomaban yerba mate antes de la llegada de los jesuitas, que la cultivaron a gran escala. Tras su expulsión se decía que se habían llevado el secreto para germinarla, algo que hoy se considera un mito. A finales del XIX, Carlos Thays logró que brotaran las semillas remojándolas en agua muy caliente.",
    "where": "Con el primer mate; Thays experimentó en el Botánico porteño.",
    "quiz": {
      "q": "¿Cómo hizo Thays germinar las semillas?",
      "options": [
        "Congelándolas",
        "Con agua muy caliente",
        "Tostándolas"
      ],
      "answer": 1
    }
  },
  {
    "id": "exodo-san-ignacio",
    "zone": "iguazu",
    "title": "Doce mil personas huyendo río abajo",
    "text": "En 1631, unos 12.000 guaraníes abandonaron las misiones del Guairá, hoy Brasil, con el jesuita Ruiz de Montoya. Huían de los bandeirantes, cazadores de esclavos de São Paulo que habían capturado a miles. Los supervivientes de aquel éxodo refundaron San Ignacio Miní, cuyas ruinas de piedra roja siguen en pie en Misiones.",
    "where": "Ruinas de San Ignacio, si bajáis por la provincia.",
    "quiz": {
      "q": "¿De quién huían los guaraníes?",
      "options": [
        "De los jesuitas",
        "De una inundación",
        "De cazadores de esclavos"
      ],
      "answer": 2
    }
  },
  {
    "id": "bertoni-stevia",
    "zone": "iguazu",
    "title": "Un suizo, una imprenta, la stevia",
    "text": "El suizo Moisés Bertoni se instaló con su familia en la selva paraguaya, río Paraná abajo, y montó una imprenta para publicar allí sus libros. Describió para la ciencia la stevia, pero no la descubrió: los guaraníes ya la usaban y la llamaban ka'a he'ê, «hierba dulce».",
    "where": "Hito Tres Fronteras: Paraguay está al otro lado.",
    "quiz": {
      "q": "¿Quién usaba ya la stevia antes de Bertoni?",
      "options": [
        "Los guaraníes",
        "Los suizos",
        "Los jesuitas"
      ],
      "answer": 0
    }
  },
  {
    "id": "obelisco-condenado",
    "zone": "buenos-aires",
    "title": "El Obelisco estuvo condenado a muerte",
    "text": "Se levantó en 1936, en unos dos meses, para celebrar los 400 años de la primera fundación de la ciudad. Tres años después, los concejales votaron derribarlo por feo, caro y peligroso: se le caían las losas. Lo salvó el veto del intendente. Hoy nadie imagina Buenos Aires sin él.",
    "where": "Cruce de la 9 de Julio con Corrientes.",
    "quiz": {
      "q": "¿Qué votaron los concejales en 1939?",
      "options": [
        "Pintarlo de rojo",
        "Demolerlo",
        "Hacerlo más alto"
      ],
      "answer": 1
    }
  },
  {
    "id": "borges-manzana",
    "zone": "buenos-aires",
    "title": "Borges fundó la ciudad en Palermo",
    "text": "Buenos Aires se fundó dos veces: en 1536 con Pedro de Mendoza y, tras quedar destruida, en 1580 con Juan de Garay. Borges inventó una tercera. En un poema sitúa la fundación en su barrio, en la manzana de Guatemala, Serrano, Paraguay y Gurruchaga. Un tramo de Serrano lleva hoy su nombre.",
    "where": "Palermo: buscad esas cuatro calles y rodead la manzana.",
    "quiz": {
      "q": "¿En qué barrio situó Borges la fundación?",
      "options": [
        "San Telmo",
        "La Boca",
        "Palermo"
      ],
      "answer": 2
    }
  },
  {
    "id": "reserva-escombros",
    "zone": "buenos-aires",
    "title": "Una reserva nacida de escombros",
    "text": "Bajo las lagunas de la Costanera Sur hay casas. La dictadura demolió miles de inmuebles para abrir autopistas y volcó los escombros al río para ganar terreno y edificar. El plan se abandonó, la naturaleza ocupó el solar y en 1986 se protegió. En la orilla aún asoman ladrillos.",
    "where": "Reserva Costanera Sur: mirad los ladrillos de la orilla.",
    "quiz": {
      "q": "¿Sobre qué creció la reserva?",
      "options": [
        "Escombros de demoliciones",
        "Un antiguo zoo",
        "Una isla natural"
      ],
      "answer": 0
    }
  },
  {
    "id": "madres-circulen",
    "zone": "buenos-aires",
    "title": "La orden que creó una ronda",
    "text": "El 30 de abril de 1977, en plena dictadura, catorce madres fueron a la Plaza de Mayo a preguntar por sus hijos desaparecidos. La policía les ordenó circular, y circularon: de dos en dos, alrededor de la Pirámide. Ese año adoptaron un pañuelo blanco, al principio tela de pañal, para reconocerse.",
    "where": "Plaza de Mayo; la ronda tradicional es los jueves.",
    "quiz": {
      "q": "¿De qué eran los primeros pañuelos?",
      "options": [
        "De seda",
        "De tela de pañal",
        "De papel"
      ],
      "answer": 1
    }
  },
  {
    "id": "hornero-votado",
    "zone": "buenos-aires",
    "title": "El pájaro que eligieron los niños",
    "text": "En 1928, el diario La Razón preguntó a los escolares qué ave representaba al país. Llegaron 40.000 cupones, y el majestuoso cóndor perdió: ganó el hornero, con 10.725 votos, casi el doble. A los niños les gustaba que fuera trabajador. Su nido de barro parece un horno, y de ahí su nombre.",
    "where": "Parques de Palermo: buscad nidos de barro en alto.",
    "quiz": {
      "q": "¿A qué ave derrotó el hornero?",
      "options": [
        "Al flamenco",
        "Al pingüino",
        "Al cóndor"
      ],
      "answer": 2
    }
  },
  {
    "id": "barolo-dante-mito",
    "zone": "buenos-aires",
    "title": "El Barolo, Dante y un bulo",
    "text": "Os contarán que el Palacio Barolo, de 1923, copia la Divina Comedia: infierno abajo, paraíso arriba. Suena perfecto, pero un investigador del CONICET no halló ningún documento del arquitecto ni del dueño que lo pruebe. La idea se difundió a partir de un artículo de 1993. El faro de la cúspide sí es real.",
    "where": "Avenida de Mayo, camino del Congreso: mirad la cúspide.",
    "quiz": {
      "q": "¿De cuándo es el artículo que difundió la idea?",
      "options": [
        "1993",
        "1923",
        "1810"
      ],
      "answer": 0
    }
  },
  {
    "id": "ateneo-gardel",
    "zone": "buenos-aires",
    "title": "Librería abajo, Gardel arriba",
    "text": "Antes de vender libros, El Ateneo fue el teatro Grand Splendid, abierto en 1919. Conserva palcos, telón y una cúpula pintada para celebrar el fin de la Primera Guerra Mundial. En su último piso hubo un estudio de grabación por el que pasó Carlos Gardel. En el escenario, hoy, se toma café.",
    "where": "El Ateneo Grand Splendid, avenida Santa Fe 1860.",
    "quiz": {
      "q": "¿Qué celebra la pintura de la cúpula?",
      "options": [
        "El tango",
        "El fin de una guerra",
        "La independencia"
      ],
      "answer": 1
    }
  },
  {
    "id": "fileteado-prohibido",
    "zone": "buenos-aires",
    "title": "El arte expulsado de los autobuses",
    "text": "Esas letras con volutas, flores y sombras nacieron en los carros de caballos que repartían leche, fruta y pan. Pasaron a camiones y colectivos hasta que en 1975 se prohibieron en los autobuses: se alegó que confundían a los pasajeros al leer el número. En 2015, la UNESCO las declaró patrimonio inmaterial.",
    "where": "En carteles de bares y tiendas de toda la ciudad.",
    "quiz": {
      "q": "¿Dónde nació el fileteado?",
      "options": [
        "En los teatros",
        "En los tranvías",
        "En carros de reparto"
      ],
      "answer": 2
    }
  },
  {
    "id": "subte-a-1913",
    "zone": "buenos-aires",
    "title": "Metro porteño antes que en España",
    "text": "La línea A abrió el 1 de diciembre de 1913: fue el primer metro de América Latina y de todos los países de habla hispana, España incluida. Sus coches belgas, fabricados en aquella misma década, siguieron llevando pasajeros hasta enero de 2013. Casi un siglo de servicio.",
    "where": "Línea A, bajo la Avenida de Mayo.",
    "quiz": {
      "q": "¿Hasta qué año circularon los coches belgas?",
      "options": [
        "2013",
        "1950",
        "1978"
      ],
      "answer": 0
    }
  },
  {
    "id": "moreno-nunca-lo-vio",
    "zone": "patagonia",
    "title": "Moreno nunca vio el Perito Moreno",
    "text": "Francisco Moreno, perito en los límites con Chile, exploró la zona en 1877 y bautizó el lago Argentino. Supo que había un gran glaciar, pero no llegó hasta él. El teniente Iglesias le puso su nombre en 1899, como homenaje. Vosotros sí vais a verlo: le lleváis ventaja.",
    "where": "En las pasarelas, con el glaciar delante.",
    "quiz": {
      "q": "¿Qué relación tuvo Moreno con el glaciar?",
      "options": [
        "Nunca llegó a verlo",
        "Lo cruzó a pie",
        "Nació al lado"
      ],
      "answer": 0
    }
  },
  {
    "id": "glaciar-dique",
    "zone": "patagonia",
    "title": "La presa de hielo que reventaba",
    "text": "Cuando el glaciar tocaba la península, cerraba el paso al agua del brazo Rico. El nivel subía, el agua abría un túnel y el arco de hielo se desplomaba. En 2018 cayó de noche, sin público. En 2026 el frente retrocedió 910 metros en cien días: ese espectáculo podría desaparecer.",
    "where": "Desde las pasarelas, frente al canal entre hielo y tierra.",
    "quiz": {
      "q": "¿Qué rompía la presa de hielo?",
      "options": [
        "Un terremoto",
        "El agua, abriendo un túnel",
        "La dinamita"
      ],
      "answer": 1
    }
  },
  {
    "id": "leyenda-calafate",
    "zone": "patagonia",
    "title": "Koonek y el arbusto del regreso",
    "text": "Cuenta una leyenda tehuelche que la anciana Koonek, demasiado cansada para migrar, quedó sola en invierno. En primavera riñó a los pájaros por abandonarla y prometió darles abrigo y alimento. Al abrir su toldo hallaron un arbusto espinoso de flores amarillas. Por eso se dice que quien come calafate vuelve.",
    "where": "En un helado de calafate o junto a la estepa.",
    "quiz": {
      "q": "Según la leyenda, ¿en qué se convirtió Koonek?",
      "options": [
        "En glaciar",
        "En cóndor",
        "En arbusto de calafate"
      ],
      "answer": 2
    }
  },
  {
    "id": "la-anita-1921",
    "zone": "patagonia",
    "title": "La matanza de la estancia Anita",
    "text": "En diciembre de 1921, peones rurales en huelga por mejores condiciones se rindieron al Ejército en la estancia Anita. Muchos fueron fusilados y enterrados en fosas comunes. Las cifras van de 120 a más de 200, según la fuente. Un cenotafio junto a la carretera los recuerda; es sitio de memoria desde 2010.",
    "where": "Ruta 15, a unos 40 kilómetros de El Calafate.",
    "quiz": {
      "q": "¿Quiénes fueron fusilados en la estancia Anita?",
      "options": [
        "Peones en huelga",
        "Contrabandistas",
        "Soldados chilenos"
      ],
      "answer": 0
    }
  },
  {
    "id": "darwin-media-vuelta",
    "zone": "patagonia",
    "title": "Darwin se volvió demasiado pronto",
    "text": "En 1834, Darwin y el capitán FitzRoy remontaron el río Santa Cruz arrastrando las barcas con cuerdas. Avistaron los Andes nevados, pero tras más de dos semanas escaseaban las provisiones y regresaron. No supieron que les faltaban unas decenas de kilómetros para llegar a un lago inmenso: el Argentino.",
    "where": "Lago Argentino, desde El Calafate: de él nace el río.",
    "quiz": {
      "q": "¿Por qué dieron media vuelta?",
      "options": [
        "Por un naufragio",
        "Por falta de provisiones",
        "Por un volcán"
      ],
      "answer": 1
    }
  },
  {
    "id": "la-leona-puma",
    "zone": "patagonia",
    "title": "La Leona: un puma, tres forajidos",
    "text": "El río La Leona se llama así porque una puma atacó allí al explorador Francisco Moreno en 1877. El parador, de 1894, presume de otro visitante: Butch Cassidy, huyendo tras un atraco en 1905. Tomadlo como leyenda local: los historiadores discrepan sobre quiénes fueron aquellos ladrones. La tarta casera sí está documentada.",
    "where": "Parador La Leona, a mitad de camino a El Chaltén.",
    "quiz": {
      "q": "¿Qué animal dio nombre al río?",
      "options": [
        "Una leona marina",
        "Una yegua",
        "Una puma"
      ],
      "answer": 2
    }
  },
  {
    "id": "chalten-pueblo-frontera",
    "zone": "patagonia",
    "title": "Un pueblo nacido de una disputa",
    "text": "El Chaltén nació por ley el 12 de octubre de 1985: Argentina quería afirmar su presencia mientras discutía con Chile la frontera del lago del Desierto. El nombre es mucho más antiguo. En lengua tehuelche significa «montaña humeante», por la nube que suele coronar el Fitz Roy. No es un volcán.",
    "where": "Al llegar a El Chaltén, buscando la nube del Fitz Roy.",
    "quiz": {
      "q": "¿Qué es el «humo» del Chaltén?",
      "options": [
        "Una nube",
        "Ceniza volcánica",
        "Humo de hogueras"
      ],
      "answer": 0
    }
  },
  {
    "id": "fitz-roy-1952",
    "zone": "patagonia",
    "title": "El compañero que no llegó",
    "text": "Los franceses Lionel Terray y Guido Magnone pisaron por primera vez la cumbre del Fitz Roy el 2 de febrero de 1952. Su compañero Jacques Poincenot no llegó a tocar la montaña: se ahogó semanas antes cruzando el río Fitz Roy. La aguja vecina, y un campamento del sendero, llevan su nombre.",
    "where": "Campamento Poincenot, camino de la laguna de los Tres.",
    "quiz": {
      "q": "¿Cómo murió Jacques Poincenot?",
      "options": [
        "En un alud",
        "Cruzando un río",
        "Cayendo de la cumbre"
      ],
      "answer": 1
    }
  },
  {
    "id": "cerro-torre-compresor",
    "zone": "patagonia",
    "title": "El compresor colgado del Cerro Torre",
    "text": "Cesare Maestri aseguró haber subido el Cerro Torre en 1959; su compañero Toni Egger murió bajando, con la única cámara. Casi nadie le creyó. Volvió en 1970 con un compresor, clavó unos 400 anclajes, se quedó sin pisar la cumbre y dejó allí la máquina. La primera cima indiscutida llegó en 1974.",
    "where": "Laguna Torre, si las nubes dejan ver la aguja.",
    "quiz": {
      "q": "¿Qué abandonó Maestri en la pared?",
      "options": [
        "Una bandera",
        "Una cámara",
        "Un compresor"
      ],
      "answer": 2
    }
  }
];
