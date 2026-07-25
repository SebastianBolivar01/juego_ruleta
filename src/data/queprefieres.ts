export interface DilemaQuePrefieres {
  id: string;
  opcionA: string;
  opcionB: string;
  nivel: 'suave' | 'picante' | 'extremo';
  activo: boolean;
}

export const NIVELES_QUE_PREFIERES = {
  suave: {
    label: 'suave',
    color: '#60A5FA',
    descripcion: 'dilemas divertidos e inofensivos',
  },
  picante: {
    label: 'picante',
    color: '#F97316',
    descripcion: 'elecciones comprometedoras',
  },
  extremo: {
    label: 'extremo',
    color: '#EF4444',
    descripcion: 'dilemas sin filtro ni piedad',
  },
} as const;

export const QUE_PREFIERES_INICIALES: DilemaQuePrefieres[] = [
  // ─── SUAVE ──────────────────────────────────────────────────────────────
  { id: 'qp_s1',  opcionA: 'Saber el futuro', opcionB: 'Cambiar el pasado', nivel: 'suave', activo: true },
  { id: 'qp_s2',  opcionA: 'Tener teletransportación', opcionB: 'Poder leer mentes', nivel: 'suave', activo: true },
  { id: 'qp_s3',  opcionA: 'Comer solo pizza toda la vida', opcionB: 'Comer solo hamburguesas toda la vida', nivel: 'suave', activo: true },
  { id: 'qp_s4',  opcionA: 'Vivir sin internet por 1 año', opcionB: 'Vivir sin música por 1 año', nivel: 'suave', activo: true },
  { id: 'qp_s5',  opcionA: 'Ser invisible cuando quieras', opcionB: 'Poder volar cuando quieras', nivel: 'suave', activo: true },
  { id: 'qp_s6',  opcionA: 'Vestirte de etiqueta siempre', opcionB: 'Vestirte en pijama siempre', nivel: 'suave', activo: true },
  { id: 'qp_s7',  opcionA: 'Tener 10 perros', opcionB: 'Tener 10 gatos', nivel: 'suave', activo: true },
  { id: 'qp_s8',  opcionA: 'Viajar al pasado (año 1800)', opcionB: 'Viajar al futuro (año 3000)', nivel: 'suave', activo: true },
  { id: 'qp_s9',  opcionA: 'Hablar todos los idiomas', opcionB: 'Hablar con los animales', nivel: 'suave', activo: true },
  { id: 'qp_s10', opcionA: 'No volver a sentir frío', opcionB: 'No volver a sentir calor', nivel: 'suave', activo: true },
  { id: 'qp_s11', opcionA: 'Ganar la lotería hoy', opcionB: 'Vivir 150 años sano', nivel: 'suave', activo: true },
  { id: 'qp_s12', opcionA: 'Bailar cada vez que suena música', opcionB: 'Cantar todo lo que dices en voz alta', nivel: 'suave', activo: true },
  { id: 'qp_s13', opcionA: 'Vivir en la playa para siempre', opcionB: 'Vivir en las montañas para siempre', nivel: 'suave', activo: true },
  { id: 'qp_s14', opcionA: 'Tener un botón de pausa en la vida', opcionB: 'Tener un botón de rebobinar', nivel: 'suave', activo: true },
  { id: 'qp_s15', opcionA: 'Nunca más tener que dormir', opcionB: 'Nunca más tener que comer', nivel: 'suave', activo: true },
  { id: 'qp_s16', opcionA: 'Tener dinero infinito pero no amigos', opcionB: 'Tener amigos leales pero vivir justo', nivel: 'suave', activo: true },
  { id: 'qp_s17', opcionA: 'Ser superhéroe en secreto', opcionB: 'Ser famoso mundialmente', nivel: 'suave', activo: true },
  { id: 'qp_s18', opcionA: 'Comer helado con sabor a ajo', opcionB: 'Tomar café con sabor a sal', nivel: 'suave', activo: true },
  { id: 'qp_s19', opcionA: 'Rerte sin parar en momentos serios', opcionB: 'Llorar cada vez que te enojas', nivel: 'suave', activo: true },
  { id: 'qp_s20', opcionA: 'Que todos escuchen tus pensamientos', opcionB: 'Que todos vean tus búsquedas en Google', nivel: 'suave', activo: true },

  // ─── PICANTE ────────────────────────────────────────────────────────────
  { id: 'qp_p1',  opcionA: 'Besar a tu ex', opcionB: 'Besar a alguien de este grupo a la suerte', nivel: 'picante', activo: true },
  { id: 'qp_p2',  opcionA: 'Mostrar tu último chat de WhatsApp', opcionB: 'Mostrar tu galería de fotos', nivel: 'picante', activo: true },
  { id: 'qp_p3',  opcionA: 'Tener una cita con el amor de tu vida', opcionB: 'Pasar una noche salvaje sin ataduras', nivel: 'picante', activo: true },
  { id: 'qp_p4',  opcionA: 'Saber exactamente cuándo vas a morir', opcionB: 'Saber exactamente de qué vas a morir', nivel: 'picante', activo: true },
  { id: 'qp_p5',  opcionA: 'Contar tu secreto más oscuro al grupo', opcionB: 'Tomar 3 shots seguidos', nivel: 'picante', activo: true },
  { id: 'qp_p6',  opcionA: 'Salir con alguien 15 años mayor', opcionB: 'Salir con alguien 10 años menor (legal)', nivel: 'picante', activo: true },
  { id: 'qp_p7',  opcionA: 'Que tu mamá lea tus chats', opcionB: 'Que tu jefe lea tus chats', nivel: 'picante', activo: true },
  { id: 'qp_p8',  opcionA: 'Descubrir que tu pareja te engaña', opcionB: 'Tener que confesar que tú engañaste', nivel: 'picante', activo: true },
  { id: 'qp_p9',  opcionA: 'Tener sex* fabuloso pero sin amor', opcionB: 'Tener amor puro pero sex* aburrido', nivel: 'picante', activo: true },
  { id: 'qp_p10', opcionA: 'Confesar tu crush secreto hoy', opcionB: 'Recibir un rechazo público', nivel: 'picante', activo: true },
  { id: 'qp_p11', opcionA: 'Que todos en la fiesta conozcan tu fetiche', opcionB: 'Que tu familia conozca tu fetiche', nivel: 'picante', activo: true },
  { id: 'qp_p12', opcionA: 'Volver con tu peor ex por 1 mes', opcionB: 'Estar soltero los próximos 5 años', nivel: 'picante', activo: true },
  { id: 'qp_p13', opcionA: 'Bailar pegado con alguien del grupo elegido al azar', opcionB: 'Llamar a un contacto al azar y cantarle', nivel: 'picante', activo: true },
  { id: 'qp_p14', opcionA: 'Tener mal aliento para siempre', opcionB: 'Tener mal olor corporal para siempre', nivel: 'picante', activo: true },
  { id: 'qp_p15', opcionA: 'Perder todas tus fotos de la vida', opcionB: 'Perder todos tus contactos del teléfono', nivel: 'picante', activo: true },
  { id: 'qp_p16', opcionA: 'Mandar una foto atrevida por error al grupo familiar', opcionB: 'Mandar una nota de voz vergonzosa a tu jefe', nivel: 'picante', activo: true },
  { id: 'qp_p17', opcionA: 'Encontrar al amor de tu vida y perderlo en 1 año', opcionB: 'Nunca encontrar al amor de tu vida', nivel: 'picante', activo: true },
  { id: 'qp_p18', opcionA: 'Besar al peor bailarín de la fiesta', opcionB: 'Besar a la persona más aburrida de la fiesta', nivel: 'picante', activo: true },
  { id: 'qp_p19', opcionA: 'Ser el más inteligente del grupo pero poco atractivo', opcionB: 'Ser extremadamente guapo pero muy ingenuo', nivel: 'picante', activo: true },
  { id: 'qp_p20', opcionA: 'Que tu pareja vea tu historial de navegación', opcionB: 'Que tu pareja vea tus mensajes eliminados', nivel: 'picante', activo: true },

  // ─── EXTREMO ───────────────────────────────────────────────────────────
  { id: 'qp_e1',  opcionA: 'Que todos en este grupo vean tus fotos íntimas', opcionB: 'Ver las fotos íntimas de todos en este grupo', nivel: 'extremo', activo: false },
  { id: 'qp_e2',  opcionA: 'Intercambiar cuerpo con tu peor enemigo por 1 semana', opcionB: 'Intercambiar cuerpo con tu ex por 1 semana', nivel: 'extremo', activo: false },
  { id: 'qp_e3',  opcionA: 'Tener intimidad con las luces prendidas y espejo gigante', opcionB: 'Tener intimidad en total oscuridad y silencio absoluto', nivel: 'extremo', activo: false },
  { id: 'qp_e4',  opcionA: 'Revelar tu mayor fantasía al grupo ahora mismo', opcionB: 'Cumplir un reto atrevido elegido por el grupo', nivel: 'extremo', activo: false },
  { id: 'qp_e5',  opcionA: 'Que tu ex lea todos tus pensamientos sobre él/ella', opcionB: 'Que tu pareja actual sepa exactamente con cuántos has estado', nivel: 'extremo', activo: false },
  { id: 'qp_e6',  opcionA: 'Nunca más poder consumir alcohol', opcionB: 'Nunca más poder tener relaciones sentimentales', nivel: 'extremo', activo: false },
  { id: 'qp_e7',  opcionA: 'Cacharte a tus padres en un momento íntimo', opcionB: 'Que tus padres te cachen a ti en un momento íntimo', nivel: 'extremo', activo: false },
  { id: 'qp_e8',  opcionA: 'Vivir en una isla desierta con tu ex', opcionB: 'Vivir en una isla desierta totalmente solo', nivel: 'extremo', activo: false },
  { id: 'qp_e9',  opcionA: 'Tener que casarte con la última persona con la que hablaste', opcionB: 'Nunca poder casarte ni convivir con nadie', nivel: 'extremo', activo: false },
  { id: 'qp_e10', opcionA: 'Perder la memoria de los últimos 5 años', opcionB: 'No poder crear recuerdos nuevos en los próximos 5 años', nivel: 'extremo', activo: false },
  { id: 'qp_e11', opcionA: 'Pasar 1 año en prisión por algo que no hiciste', opcionB: 'Hacer algo ilegal y vivir con el miedo de que te descubran', nivel: 'extremo', activo: false },
  { id: 'qp_e12', opcionA: 'Tener que decirle "te amo" a alguien de la fiesta', opcionB: 'Tener que decirle a alguien de la fiesta por qué no te cae bien', nivel: 'extremo', activo: false },
  { id: 'qp_e13', opcionA: 'Que un video tuyo vergonzoso se haga viral en TikTok', opcionB: 'Que tus fotos privadas se filtren en la red', nivel: 'extremo', activo: false },
  { id: 'qp_e14', opcionA: 'Tener intimidad con tu pareja disfrazados de muñecos', opcionB: 'Tener intimidad en un lugar con riesgo de ser atrapados', nivel: 'extremo', activo: false },
  { id: 'qp_e15', opcionA: 'Saber el día exacto en que te van a romper el corazón', opcionB: 'Saber la razón exacta por la que te van a dejar', nivel: 'extremo', activo: false },
  { id: 'qp_e16', opcionA: 'Tener que borrar todas tus redes sociales para siempre', opcionB: 'Tener que regalar tu teléfono actual a un extraño', nivel: 'extremo', activo: false },
  { id: 'qp_e17', opcionA: 'Tener un romance tóxico inolvidable', opcionB: 'Tener una relación sana pero sin chispa', nivel: 'extremo', activo: false },
  { id: 'qp_e18', opcionA: 'Confesar al grupo la locura más grande que has hecho por amor', opcionB: 'Confesar la mentira más grande que has dicho a un amigo', nivel: 'extremo', activo: false },
  { id: 'qp_e19', opcionA: 'Estar varado en un ascensor con tu ex por 12 horas', opcionB: 'Estar varado en un ascensor con tu suegra por 24 horas', nivel: 'extremo', activo: false },
  { id: 'qp_e20', opcionA: 'Tomar 2 shots cargados en este momento', opcionB: 'Recibir un castigo físico inofensivo del grupo (cosquillas/pescozón)', nivel: 'extremo', activo: false },
];
