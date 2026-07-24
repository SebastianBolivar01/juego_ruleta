export type NivelVerdad = 'suave' | 'fuerte' | 'extremo';

export interface PreguntaVerdad {
  id: string;
  texto: string;
  nivel: NivelVerdad;
  activo: boolean;
}

export const NIVELES_VERDAD = {
  suave: { label: '😌 Suave', color: '#60A5FA' },
  fuerte: { label: '🔥 Fuerte', color: '#F59E0B' },
  extremo: { label: '🔞 Extremo', color: '#E11D48' },
};

export const VERDADES_INICIALES: PreguntaVerdad[] = [
  // Suave
  { id: 'v01', texto: '¿Cuál es tu gusto culposo musical que no le dices a nadie?', nivel: 'suave', activo: true },
  { id: 'v02', texto: '¿Cuál es la mentira más estúpida que has dicho para no salir?', nivel: 'suave', activo: true },
  { id: 'v03', texto: '¿Qué es lo más vergonzoso que has hecho estando borracho(a)?', nivel: 'suave', activo: true },
  { id: 'v04', texto: '¿Alguna vez te has enamorado de un profesor(a)?', nivel: 'suave', activo: true },
  { id: 'v05', texto: '¿Qué es lo más ridículo que has buscado en Google?', nivel: 'suave', activo: true },
  { id: 'v06', texto: '¿A quién del grupo le tienes más confianza y por qué?', nivel: 'suave', activo: true },
  { id: 'v07', texto: '¿Has usado alguna vez la cuenta de Netflix de alguien más sin que lo supiera?', nivel: 'suave', activo: true },

  // Fuerte
  { id: 'v08', texto: '¿Alguna vez te has besado con la expareja de algún amigo(a)?', nivel: 'fuerte', activo: true },
  { id: 'v09', texto: 'De las personas presentes, ¿a quién eliminarías de tu vida si te obligaran?', nivel: 'fuerte', activo: true },
  { id: 'v10', texto: '¿Cuál es el secreto que juraste nunca contarle a nadie?', nivel: 'fuerte', activo: true },
  { id: 'v11', texto: '¿Alguna vez has sido infiel? (Ya sea físico o emocional)', nivel: 'fuerte', activo: true },
  { id: 'v12', texto: 'Si tuvieras que tener una cita con alguien de este grupo, ¿quién sería y por qué?', nivel: 'fuerte', activo: true },
  { id: 'v13', texto: '¿Qué es lo más ilegal que has hecho?', nivel: 'fuerte', activo: true },
  { id: 'v14', texto: '¿A quién del grupo stalkeas más en redes sociales?', nivel: 'fuerte', activo: true },

  // Extremo
  { id: 'v15', texto: 'De los presentes, ¿con quién tendrías una aventura de una noche?', nivel: 'extremo', activo: true },
  { id: 'v16', texto: '¿Cuál ha sido tu experiencia más bizarra en el ámbito sexual?', nivel: 'extremo', activo: true },
  { id: 'v17', texto: '¿Has mandado nudes alguna vez? ¿A quién de este grupo se las mandarías?', nivel: 'extremo', activo: true },
  { id: 'v18', texto: 'Nombra a la persona aquí presente que crees que es peor en la cama y por qué.', nivel: 'extremo', activo: true },
  { id: 'v19', texto: '¿Alguna vez te han descubierto en pleno acto? ¿Quién fue?', nivel: 'extremo', activo: true },
  { id: 'v20', texto: 'Si pudieras hacer un trío con dos personas de este grupo, ¿a quiénes elegirías?', nivel: 'extremo', activo: true },
];
