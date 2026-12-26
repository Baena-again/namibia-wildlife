/** What must be settled before leaving, in order of urgency. */
export const todos: { id: string; text: string; why: string; by: string }[] = [
  { id: "noches-iguazu", text: "Cerrar las noches del 12 y el 14 en Iguazú", why: "Son las únicas sin reserva en el itinerario.", by: "Cuanto antes" },
  { id: "pasaportes", text: "Revisar la caducidad de los pasaportes", why: "3 meses para Argentina. Para el lado brasileño, 6 meses desde el día en que salgáis de Brasil.", by: "Cuanto antes" },
  { id: "atardecer", text: "Preguntar por «Atardecer en Cataratas» del 14 de marzo", why: "Plazas limitadas y entrada aparte.", by: "Cuanto antes" },
  { id: "vacuna", text: "Pedir cita en un centro de vacunación internacional", why: "La fiebre amarilla se recomienda para Iguazú, al menos 10 días antes de viajar.", by: "Enero" },
  { id: "seguro", text: "Contratar el seguro de viaje", why: "Exteriores pide poder acreditar 20.000 dólares de cobertura.", by: "Enero" },
  { id: "carne", text: "Preguntar a la empresa del coche qué permiso exige", why: "No hemos podido confirmar si basta el español.", by: "Enero" },
  { id: "congreso", text: "Inscribiros en la visita al Congreso", why: "Las inscripciones de 2027 abren el 1 de febrero. Es gratis y pide pasaporte.", by: "1 de febrero" },
  { id: "cataratas", text: "Comprar las entradas de las cataratas", why: "El lado argentino las vende con 30 días de antelación.", by: "Mediados de febrero" },
  { id: "barolo", text: "Reservar el Palacio Barolo para el jueves 18", why: "Solo se entra con visita guiada. Horario y precio, por confirmar en su web.", by: "Principios de marzo" },
  { id: "flexipass", text: "Comprar el Flexipass de Los Glaciares", why: "Tres días por 100.000 pesos. Pagando día a día saldría por 125.000 o más.", by: "Antes del 22 de marzo" },
  { id: "anfitrion", text: "Avisar al anfitrión de Palermo de la llegada tardía", why: "Aterrizáis a las 21:02 y la entrada es hasta las 22:00.", by: "Principios de marzo" },
];
