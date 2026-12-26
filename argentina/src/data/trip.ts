import type { ZoneId } from "./types";

export const planB: Record<ZoneId, { when: string; do: string }[]> = {
  iguazu: [
    { when: "Llueve", do: "Chubasquero y Circuito Inferior: os ibais a mojar igual. El parque abre también con lluvia, aunque el sendero Macuco puede cerrar." },
    { when: "Hace demasiado calor", do: "Madrugad para el Inferior, comed a la sombra y dejad el Superior, casi llano, para el final." },
    { when: "Estamos cansados", do: "Solo el Circuito Superior: 90 minutos y accesible. Las cataratas desde arriba, sin escaleras." },
    { when: "Solo hay 2 horas", do: "Un único circuito, el Inferior. Es el que más cerca pasa del agua." },
  ],
  "buenos-aires": [
    { when: "Llueve", do: "Librerías, un café largo y píldoras de historia. La reserva y el Ecoparque pueden cerrar con mal tiempo." },
    { when: "Es lunes", do: "Reserva, Ecoparque y Rosedal cierran. Paseo por los parques abiertos de Palermo: horneros y cotorras no libran." },
    { when: "Estamos cansados", do: "Banco, mate y prismáticos junto a los lagos. Veinte minutos dan para cuatro figuritas." },
    { when: "Solo hay 2 horas", do: "Lagos de Palermo y Rosedal. Si es por la mañana, mejor Costanera Sur." },
  ],
  patagonia: [
    { when: "Hay mucho viento", do: "Chorrillo del Salto en vez de una laguna: 3 km de ida, sin desnivel y entre árboles." },
    { when: "Llueve o no se ve el Fitz Roy", do: "Bosque despacio, escuchando al carpintero gigante. Y mirad el cielo cada media hora: aquí cambia." },
    { when: "Estamos cansados", do: "Mirador de los Cóndores: 1 km y 45 minutos de subida, con prismáticos y termo." },
    { when: "Solo hay 2 horas", do: "Mirador de los Cóndores en El Chaltén. En El Calafate, Laguna Nimez." },
  ],
};

export const bingo: Record<ZoneId, string[]> = {
  iguazu: ["Un coatí más interesado en una mochila que en su dueño", "Chubasquero recién estrenado, dueño empapado", "Un arcoíris completo", "Un tucán en vuelo", "Tierra roja en las zapatillas", "Vencejos junto al agua", "Foto arruinada por una gota", "Una mariposa que se posa en alguien", "Un lagarto que cruza como si pagara alquiler"],
  "buenos-aires": ["Paseador con cinco perros o más", "Termo de mate bajo el brazo", "Un nido de hornero", "Cotorras más ruidosas que el tráfico", "«Che» y «dale» en la misma frase", "Discusión apasionada sobre fútbol o pizza", "Una librería abierta de noche", "Un cartel fileteado", "Invitado que baila mejor de lo previsto"],
  patagonia: ["Un gorro que intenta escapar", "Un guanaco que os mira fijamente", "Un cóndor diez segundos sin aletear", "Trueno de hielo sin ver qué cayó", "El Fitz Roy sin una nube", "«Ya queda poco», dicho por alguien que baja", "Una lenga ya roja", "Cuatro estaciones en una hora", "Un zorro cruzando la ruta"],
};

type Item = { text: string; url?: string };
const IG = "https://iguazuargentina.com/planifica-tu-visita/";
const PN = "https://www.argentina.gob.ar/parquesnacionales/losglaciares/";
const EX = "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/paginas/detalle-recomendaciones-de-viaje.aspx?trc=argentina";

export const advice: { title: string; zone?: ZoneId; items: Item[] }[] = [
  { title: "Emergencias", items: [
    { text: "911 para policía y ambulancia. 107 emergencias médicas, 100 bomberos, 103 defensa civil.", url: "https://www.argentina.gob.ar/tema/emergencias" },
    { text: "Emergencia consular española desde Argentina: 15 4069 2414. Desde el extranjero: +54 9 11 4069 2414. Solo para casos graves.", url: EX },
  ] },
  { title: "Antes de salir de casa", items: [
    { text: "Pasaporte con al menos 3 meses de validez para Argentina.", url: EX },
    { text: "Para el lado brasileño de Iguazú, 6 meses de validez.", url: EX.replace("trc=argentina", "trc=brasil") },
    { text: "Seguro de viaje con cobertura médica: Exteriores pide poder acreditar 20.000 dólares. Llevad la póliza también en papel.", url: EX },
    { text: "La vacuna de la fiebre amarilla se recomienda para Iguazú y va al menos 10 días antes. Consultadlo pronto en un centro de vacunación internacional.", url: "https://www.argentina.gob.ar/fiebreamarilla/vacuna" },
    { text: "Repelente contra el dengue, también en Buenos Aires.", url: EX },
    { text: "Adaptador para enchufe tipo I, de clavijas planas. Corriente de 220 V.", url: "https://www.argentina.travel/novedades/que-enchufe-se-usa-en-argentina-voltajes-y-adaptadores-para-tu-celular" },
    { text: "Del 24 al 26 de marzo es puente. Reservad con tiempo todo lo de la Patagonia.", url: "https://www.argentina.travel/novedades/feriados-en-argentina-2027-calendario-para-planificar-tu-viaje" },
  ] },
  { title: "Dinero y transporte", items: [
    { text: "Más de una tarjeta y algo de efectivo en pesos: los cajeros no siempre tienen fondos y sacar puede salir caro.", url: EX },
    { text: "En autobuses urbanos podéis pagar con Visa o Mastercard sin contacto. Decid antes el destino al conductor.", url: "https://www.argentina.gob.ar/sube/apertura-de-sube-nuevos-medios-de-pago" },
    { text: "Propina habitual en restaurantes: 10 %. El «cubierto» es otro cargo, no la propina.", url: "https://www.theargentinaguide.com/es/info-viaje/propinas-argentina/" },
    { text: "Cuatro horas menos que en la España peninsular durante todo el viaje." },
  ] },
  { title: "Iguazú", zone: "iguazu", items: [
    { text: "Lado argentino de 8:00 a 18:00. Último ingreso al parque a las 16:00.", url: IG + "horarios-y-consejos/" },
    { text: "Entrada: 60.000 pesos. El segundo día, 50 % de descuento en taquilla con la entrada del primero.", url: IG + "faqs" },
    { text: "La pasarela argentina de la Garganta del Diablo está cerrada y sin fecha de reapertura.", url: "https://iguazuargentina.com/area-cataratas/circuito-garganta/" },
    { text: "Lado brasileño: laborables de 9:00 a 16:00, fines de semana desde las 8:30. 152 reales, mejor en línea.", url: "https://cataratasdoiguacu.com.br/blog/valor-do-ingresso-das-cataratas-em-2027/" },
    { text: "Prohibido tocar o dar de comer a los animales. Comed solo en las zonas señaladas y con la mochila cerrada.", url: IG + "faqs" },
    { text: "Marzo: entre 19 y 31 °C, húmedo y con chaparrones.", url: "https://climatestotravel.com/climate/argentina/puerto-iguazu" },
  ] },
  { title: "Buenos Aires", zone: "buenos-aires", items: [
    { text: "Reserva Costanera Sur: de martes a domingo y festivos, de 8:00 a 19:00 en marzo. Gratis. Puede cerrar con lluvia o viento.", url: "https://buenosaires.gob.ar/vicejefatura/reservas-ecologicas/reserva-ecologica-costanera-sur" },
    { text: "Ecoparque: de martes a domingo; los extranjeros pagan 19.741 pesos. Las fuentes discrepan en el horario: comprobadlo.", url: "https://buenosaires.gob.ar/gcaba_historico/noticias/ecoparque-cobraran-entrada-turistas-pero-el-ingreso-seguira-siendo" },
    { text: "Marzo: entre 18 y 27 °C.", url: "https://www.climatestotravel.com/climate/argentina/buenos-aires" },
  ] },
  { title: "Glaciar y El Chaltén", zone: "patagonia", items: [
    { text: "Perito Moreno: entrada de 8:00 a 18:00, y podéis quedaros hasta las 20:00.", url: PN + "como-llegar" },
    { text: "Tanto el glaciar como los senderos de El Chaltén cuestan 50.000 pesos al día. El Flexipass de 3 días, 100.000: mirad si os compensa.", url: "https://www.argentina.gob.ar/parquesnacionales/tarifas" },
    { text: "En El Chaltén la entrada se compra solo en línea y con tarjeta. Hacedlo con wifi.", url: PN + "tarifas" },
    { text: "En los senderos no hay cobertura: descargad mapas y entradas.", url: "https://argentina.gob.ar/sites/default/files/2019/06/folleto_senderos_zona_norte_pnlg_espanol.pdf" },
    { text: "El viento suele levantarse a media mañana: empezad pronto las rutas largas.", url: "https://www.elchalten.com/v4/es/el-clima-en-el-chalten.php" },
    { text: "Evitad conducir de noche y sujetad la puerta del coche al abrirla: el viento patagónico es muy fuerte.", url: EX },
    { text: "Laguna Nimez: 3 km. Se paga en efectivo y en pesos, unos 15.000.", url: "https://calafate.tours/en/blog/laguna-nimez-el-calafate" },
  ] },
];

export const packing: { title: string; zone?: ZoneId; note?: string; items: string[] }[] = [
  { title: "En la mochila, siempre", items: ["Pasaporte", "Permiso de conducir y tarjeta de crédito física", "Póliza del seguro en papel", "Dos tarjetas de bancos distintos", "Prismáticos", "Batería externa", "Adaptador de enchufe tipo I", "Botella de agua", "Medicación habitual y botiquín pequeño"] },
  { title: "Selva", zone: "iguazu", note: "Ligero y que seque rápido.", items: ["Repelente", "Chubasquero ligero", "Bañador", "Camisetas transpirables", "Pantalón largo fino", "Gorra y protector solar", "Sandalias que se puedan mojar", "Bolsa estanca para el móvil"] },
  { title: "Ciudad y boda", zone: "buenos-aires", items: ["Ropa de boda en su funda", "Zapatos de boda, ya domados", "Regalo o sobre", "Portátil y cargador", "Ropa cómoda para media semana", "Calzado para caminar"] },
  { title: "Hielo y viento", zone: "patagonia", note: "Tres capas. La de fuera manda.", items: ["Camiseta térmica", "Forro polar", "Chaqueta cortaviento e impermeable", "Pantalón de montaña", "Botas ya usadas", "Dos pares de calcetines gruesos", "Gorro y guantes", "Gafas de sol", "Bastones, si los usáis", "Linterna frontal", "Termo"] },
];

export const dictionary: { word: string; means: string; eg?: string }[] = [
  { word: "Che", means: "Oye. Sirve para llamar, empezar o rellenar.", eg: "Che, ¿vamos?" },
  { word: "Dale", means: "Vale, venga, de acuerdo.", eg: "Dale, nos vemos a las ocho." },
  { word: "Coger", means: "Vulgarismo sexual. Los autobuses se toman, las cosas se agarran." },
  { word: "Bondi", means: "Autobús urbano, también colectivo.", eg: "Me tomo el bondi." },
  { word: "Subte", means: "El metro." },
  { word: "Cebar", means: "Servir el mate. Lo hace siempre la misma persona, por turnos." },
  { word: "Gracias", means: "En una ronda de mate significa que no quieres más. Dilo solo al terminar." },
  { word: "Bombilla", means: "La pajita metálica del mate. No se remueve." },
  { word: "Yerba", means: "Las hojas del mate. Muy distinto de lo que estáis pensando." },
  { word: "Medialuna", means: "Cruasán, más pequeño. De manteca (dulce) o de grasa (salada)." },
  { word: "Manteca", means: "Mantequilla." },
  { word: "Palta", means: "Aguacate." },
  { word: "Frutilla", means: "Fresa." },
  { word: "Bife de chorizo", means: "Corte de vacuno. No lleva chorizo." },
  { word: "Choripán", means: "Bocadillo de chorizo a la parrilla, con chimichurri." },
  { word: "Jugoso", means: "Carne poco hecha. «A punto» suele llegar más hecha que en España." },
  { word: "Birra", means: "Cerveza." },
  { word: "Remera", means: "Camiseta." },
  { word: "Campera", means: "Chaqueta o abrigo. Palabra clave en la Patagonia." },
  { word: "Pileta", means: "Piscina." },
  { word: "Celular", means: "Móvil." },
  { word: "Auto", means: "Coche." },
  { word: "Nafta", means: "Gasolina.", eg: "Lleno de súper, por favor." },
  { word: "Ripio", means: "Pista de grava. Despacio." },
  { word: "Manejar", means: "Conducir." },
  { word: "Baño", means: "Aseo. Preguntad por «el baño», nadie dice servicio." },
  { word: "Acá, allá", means: "Aquí, allí." },
  { word: "Vos", means: "Tú. Vos tenés, vos sos, vos podés." },
  { word: "Laburo", means: "Trabajo." },
  { word: "Guita", means: "Dinero. Una «luca» son mil pesos." },
  { word: "Quilombo", means: "Lío monumental. Coloquial." },
  { word: "Bárbaro", means: "Estupendo." },
  { word: "Copado", means: "Que mola. De una persona, maja." },
  { word: "Fiaca", means: "Pereza.", eg: "Me da fiaca subir hasta la laguna." },
  { word: "Posta", means: "De verdad, en serio." },
  { word: "Al toque", means: "Enseguida." },
  { word: "Ni en pedo", means: "Ni de broma. Coloquial, entre amigos." },
  { word: "Figurita difícil", means: "El cromo que falta. También, alguien o algo raro de encontrar." },
  { word: "Lenga", means: "Árbol del bosque patagónico que enrojece en otoño." },
];
