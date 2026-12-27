/** Look-alike pairs, saying whose each trait is. Other look-alikes live in each card's `others`. */
export type Confusable = { a: string; b: string; diff: string };

export const confusables: Confusable[] = [
  { a: "culpeo-fox", b: "south-american-grey-fox", diff: "El colorado es mucho más grande y rojizo, con el mentón blanquecino. El gris es menudo, jaspeado, con una mancha negra en el mentón y otra oscura en el muslo." },
  { a: "crab-eating-fox", b: "south-american-grey-fox", diff: "El de monte tiene la parte baja de las patas casi negra y vive en la selva de Iguazú. El gris tiene la mancha negra del mentón y es de la estepa patagónica." },
  { a: "jaguar", b: "ocelot", diff: "El yaguareté es enorme y macizo, con rosetas redondeadas por todo el cuerpo. El ocelote no pasa de unos 18 kg, y sus manchas son alargadas y forman rayas en el cuello." },
  { a: "capybara", b: "coypu", diff: "El carpincho es enorme y no se le ve la cola. El coipo pesa como mucho unos 10 kg, tiene cola larga y cilíndrica, y los dientes naranjas." },
  { a: "coypu", b: "brazilian-guinea-pig", diff: "El cuis no llega al kilo, no tiene cola y sus incisivos son blancos. El coipo tiene la cola larga y nada en las lagunas." },
  { a: "azaras-agouti", b: "brazilian-guinea-pig", diff: "El agutí es más grande, de patas largas y finas, y corre por el suelo de la selva. El cuis es pequeño, rechoncho y de patas cortas." },
  { a: "andean-condor", b: "black-chested-buzzard-eagle", diff: "El cóndor es mucho mayor, oscuro por debajo y, de adulto, con collar blanco. El águila mora tiene el pecho oscuro, el vientre claro y la cola cortísima." },
  { a: "guanaco", b: "south-andean-huemul", diff: "El guanaco tiene cuello y patas larguísimos, y vive en estepa abierta. El huemul es un ciervo robusto, de patas cortas, de bosque y ladera." },
  { a: "red-brocket", b: "south-andean-huemul", diff: "La corzuela es rojiza y pequeña, y vive en la selva; el macho tiene dos astas cortas sin ramificar. El huemul es robusto, pardo y patagónico, y las astas del macho tienen forma de Y." },
  { a: "jaguar", b: "puma", diff: "El yaguareté es moteado. El puma adulto es liso, con una cola larguísima de punta negra." },
  { a: "south-american-coati", b: "black-horned-capuchin", diff: "Los dos trepan. El coatí tiene el hocico largo y la cola anillada; el mono caí, dos «cuernitos» negros y la cara bordeada de blanco crema." },
  { a: "upland-goose", b: "black-necked-swan", diff: "El cisne lleva el cuello negro y nada en aguas abiertas. El cauquén es menor, casi siempre está pastando en tierra y no tiene el cuello negro: el macho, que es el del dibujo, lo tiene blanco, y la hembra, marrón." },
  { a: "puma", b: "culpeo-fox", diff: "Los dos viven en la Patagonia. El puma es mucho mayor, de color liso y con una cola larguísima de punta negra. El zorro colorado es rojizo, de hocico fino y cola muy tupida." },
];
