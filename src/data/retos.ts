export interface Reto {
  id: string;
  texto: string;
  categoria: 'gracioso' | 'fisico' | 'social' | 'mental' | 'creativo' | 'hot';
  activo: boolean;
}

export const CATEGORIAS = {
  gracioso: { label: '😂 Gracioso', color: '#FF6B6B' },
  fisico: { label: '🏃 Físico', color: '#4ECDC4' },
  social: { label: '🤝 Social', color: '#FFE66D' },
  mental: { label: '🧠 Mental', color: '#A8E6CF' },
  creativo: { label: '🎨 Creativo', color: '#C79EF5' },
  hot: { label: '🔥 Hot (+18)', color: '#FF2E93' },
};

export const RETOS_INICIALES: Reto[] = [
  // Graciosos
  { id: 'r01', texto: 'Imita al borracho más famoso que conozcas durante 30 segundos o tómate un trago', categoria: 'gracioso', activo: true },
  { id: 'r02', texto: 'Canta el coro de cualquier canción pero cambia todas las palabras por "trago". Si te equivocas, bebe', categoria: 'gracioso', activo: true },
  { id: 'r03', texto: 'Habla en "borrachés" (arrastrando las palabras) durante los próximos 2 minutos o toma un shot', categoria: 'gracioso', activo: true },
  { id: 'r04', texto: 'Actúa como si llevaras 10 cervezas encima durante 1 minuto. El grupo vota si fue convincente; si no, toma otro trago', categoria: 'gracioso', activo: true },
  { id: 'r05', texto: 'Llora dramáticamente porque "se acabó el alcohol" por 30 segundos o tómate 2 tragos', categoria: 'gracioso', activo: true },
  { id: 'r06', texto: 'Intenta hacer reír a alguien imitando cómo toma cada persona del grupo. Si no ríen, bebes tú', categoria: 'gracioso', activo: true },
  { id: 'r07', texto: 'Baila como si llevaras 5 cervezas de más. El que menos ría se toma un shot solidario', categoria: 'gracioso', activo: true },

  // Físicos
  { id: 'r08', texto: 'Haz 10 sentadillas. Por cada una que no puedas, toma un trago', categoria: 'fisico', activo: true },
  { id: 'r09', texto: 'Mantén el equilibrio en un solo pie durante 30 segundos sosteniendo tu bebida sin derramar. Si fallas, bebes todo', categoria: 'fisico', activo: true },
  { id: 'r10', texto: 'Haz 5 lagartijas. Si no puedes, tómate un shot por cada una que te falte', categoria: 'fisico', activo: true },
  { id: 'r11', texto: 'Da 5 vueltas girando sobre ti mismo con los ojos cerrados. Si te caes o tocas a alguien, toma un shot', categoria: 'fisico', activo: true },
  { id: 'r12', texto: 'Camina en línea recta sin mirar al suelo por 5 metros. Si te desvías, toma un trago', categoria: 'fisico', activo: true },
  { id: 'r13', texto: 'Bebe tu trago con la mano no dominante sin derramar. Si derramas, termínate el vaso', categoria: 'fisico', activo: true },

  // Sociales
  { id: 'r14', texto: 'Manda un audio de voz a alguien fuera del grupo diciéndole que lo/la extrañas. Si no lo haces, tómate 2 tragos', categoria: 'social', activo: true },
  { id: 'r15', texto: 'Cuéntale al grupo la anécdota más vergonzosa que hayas tenido bebiendo. Si te niegas, shot doble', categoria: 'social', activo: true },
  { id: 'r16', texto: 'Dile a cada persona presente cuántos tragos crees que lleva encima. Cada error te cuesta un trago', categoria: 'social', activo: true },
  { id: 'r17', texto: 'Confiesa con quién del grupo beberías hasta el amanecer y por qué. Si te niegas, toma un shot', categoria: 'social', activo: true },
  { id: 'r18', texto: 'Imita cómo toma alguien del grupo. Los demás adivinen a quién; si nadie adivina, tú te tomas un trago', categoria: 'social', activo: true },
  { id: 'r19', texto: 'Cuenta un chiste de borrachos. Si no hace reír a nadie, tómate un shot de castigo', categoria: 'social', activo: true },
  { id: 'r20', texto: 'Revela qué bebida del grupo crees que es la más mala y defiende tu respuesta. Si el dueño no está de acuerdo, ambos beben', categoria: 'social', activo: true },

  // Mentales
  { id: 'r21', texto: 'Nombra 10 marcas de cerveza en 15 segundos. Por cada una que no puedas decir, toma un trago', categoria: 'mental', activo: true },
  { id: 'r22', texto: 'Di el abecedario alternando con nombres de bebidas alcohólicas (A-Aguardiente, B-Brandy...). Si te atascas, shot', categoria: 'mental', activo: true },
  { id: 'r23', texto: 'Cuenta hacia atrás desde 50 de 3 en 3 (50, 47, 44...). Por cada error, toma un sorbo', categoria: 'mental', activo: true },
  { id: 'r24', texto: 'Nombra 5 cocteles clásicos y sus ingredientes. Por cada uno que no recuerdes, toma un trago', categoria: 'mental', activo: true },
  { id: 'r25', texto: 'Di 5 brindis diferentes en idiomas distintos en 30 segundos. Si repites idioma o fallas, toma un shot', categoria: 'mental', activo: true },
  { id: 'r26', texto: 'Repite 5 veces rápido: "Si el bebedor bebe bien, bien bebe el bebedor". Cada error te cuesta un trago', categoria: 'mental', activo: true },

  // Creativos
  { id: 'r27', texto: 'Improvisa una canción publicitaria de 30 segundos para la bebida que tiene la persona a tu derecha', categoria: 'creativo', activo: true },
  { id: 'r28', texto: 'Dibuja el cock­tail perfecto en 30 segundos. El grupo vota; si pierde, el artista bebe', categoria: 'creativo', activo: true },
  { id: 'r29', texto: 'Inventa una historia de 1 minuto donde todos terminen en un bar épico. Si no convences al grupo, toma un shot', categoria: 'creativo', activo: true },
  { id: 'r30', texto: 'Crea el eslogan de una cerveza ficticia dedicada a la persona que giró la ruleta. Si le encanta, ella bebe un shot de alegría', categoria: 'creativo', activo: true },
  { id: 'r31', texto: 'Improvisa un rap de 30 segundos sobre por qué tu bebida favorita es la mejor. El grupo vota; si pierdes, toma un trago', categoria: 'creativo', activo: true },
  { id: 'r32', texto: 'Actúa como si fueras bartender y "prepara" el trago imaginario más raro para alguien del grupo. Si esa persona no lo acepta, toma un shot', categoria: 'creativo', activo: true },

  // Hot (+18 / Alcohol)
  { id: 'h01', texto: 'Dale un beso tierno en la mejilla a {opuesto} mientras le dices un brindis romantico, o tómate 2 tragos', categoria: 'hot', activo: true },
  { id: 'h02', texto: 'Aliméntale un trago en la boca a {opuesto} sin que se derrame, o toma un shot de castigo', categoria: 'hot', activo: true },
  { id: 'h03', texto: 'Susúrrale al oído a {opuesto} cuál sería el brindis perfecto si estuvieran solos, o tómate un trago', categoria: 'hot', activo: true },
  { id: 'h04', texto: 'Baila sensualmente con {opuesto} durante 45 segundos y al terminar ambos se toman un shot juntos', categoria: 'hot', activo: true },
  { id: 'h05', texto: 'Juega "Cara o Cruz" con {opuesto}: quien pierde toma un shot, quien gana puede pedirle un pequeño favor al perdedor', categoria: 'hot', activo: true },
  { id: 'h06', texto: 'Toma un shot del cuerpo de {opuesto} (en el cuello o la mano) o tómate 3 tragos si te niegas', categoria: 'hot', activo: true },
  { id: 'h07', texto: 'Hazle un brindis apasionado a {opuesto} como si fuera el amor de tu vida. Si logra ruborizarse, él/ella bebe un shot', categoria: 'hot', activo: true },
  { id: 'h08', texto: 'Comparte el mismo vaso de bebida con {opuesto}, tomando turnos con cada sorbo, durante 1 minuto', categoria: 'hot', activo: true },
  { id: 'h09', texto: 'Dile a {opuesto} qué bebida lo/la describe mejor y explica por qué con toda la sensualidad que puedas, o tómate 2 tragos', categoria: 'hot', activo: true },
  { id: 'h10', texto: 'Siéntate en las piernas de {opuesto} mientras ambos se toman un shot al mismo tiempo, o cada uno toma doble por separado', categoria: 'hot', activo: true },
  { id: 'h11', texto: 'Bebe de tu vaso sin usar las manos mientras {opuesto} lo sostiene. Si derramas, ambos beben un shot extra', categoria: 'hot', activo: true },
  { id: 'h12', texto: 'Escóndele un shot a {opuesto} en algún lugar de tu cuerpo y deja que lo encuentre. Si se rinde, tómate el shot tú', categoria: 'hot', activo: true },
  { id: 'h13', texto: 'Toma un trago del mismo vaso que {opuesto} al mismo tiempo cruzando los brazos. El que ría primero toma un shot extra', categoria: 'hot', activo: true },
  { id: 'h14', texto: 'Da un abrazo de 15 segundos a {opuesto} y convéncelo/a de tomar un shot contigo. Si se niega, bebes doble', categoria: 'hot', activo: true },
];
