/** Look-alike pairs, distilled from each card's own `distinguish` text. */
export type Confusable = { a: string; b: string; diff: string };

export const confusables: Confusable[] = [
  { a: "culpeo-fox", b: "south-american-grey-fox", diff: "El colorado es mucho más grande y rojizo, con el mentón blanquecino. El gris es menudo, jaspeado, con una mancha negra en el mentón y otra oscura en el muslo." },
  { a: "crab-eating-fox", b: "south-american-grey-fox", diff: "El de monte tiene las patas oscuras y vive en la selva de Iguazú. El gris tiene la mancha negra del mentón y es de la estepa patagónica." },
  { a: "jaguar", b: "ocelot", diff: "El yaguareté es enorme y luce rosetas. El ocelote no pasa de unos 18 kg." },
  { a: "capybara", b: "coypu", diff: "El carpincho es enorme y no se le ve la cola. El coipo pesa como mucho unos 10 kg, tiene cola larga y cilíndrica, y los dientes naranjas." },
  { a: "coypu", b: "brazilian-guinea-pig", diff: "El cuis no llega al kilo, no tiene cola y sus incisivos son blancos. El coipo tiene la cola larga y nada en las lagunas." },
  { a: "azaras-agouti", b: "brazilian-guinea-pig", diff: "El agutí es más grande y corre por el suelo de la selva. El cuis es pequeño, rechoncho y de patas cortas." },
  { a: "andean-condor", b: "black-chested-buzzard-eagle", diff: "El cóndor es mucho mayor, oscuro por debajo y con collar blanco. El águila mora tiene el vientre claro y la cola cortísima." },
  { a: "guanaco", b: "south-andean-huemul", diff: "El guanaco tiene cuello y patas larguísimos, y vive en estepa abierta. El huemul es un ciervo robusto, de patas cortas, de bosque y ladera." },
  { a: "red-brocket", b: "south-andean-huemul", diff: "La corzuela es rojiza, pequeña, con dos astas cortas sin ramificar, y vive en la selva. El huemul es robusto, pardo grisáceo y patagónico." },
  { a: "jaguar", b: "puma", diff: "El yaguareté es moteado. El puma adulto es liso, con una cola larguísima de punta negra." },
  { a: "south-american-coati", b: "black-horned-capuchin", diff: "Los dos trepan. El coatí tiene el hocico largo y la cola anillada; el mono caí, dos «cuernitos» negros y la cara bordeada de blanco." },
  { a: "upland-goose", b: "black-necked-swan", diff: "El cisne lleva el cuello negro y nada en aguas abiertas. El cauquén es menor, casi siempre está pastando en tierra y no tiene el cuello negro: el macho lo tiene blanco, y la hembra, marrón." },
];
