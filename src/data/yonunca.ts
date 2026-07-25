export interface YoNuncaFrase {
  id: string;
  texto: string;
  nivel: 'suave' | 'atrevido' | 'extremo';
  activo: boolean;
}

export const NIVELES_YO_NUNCA = {
  suave: {
    label: 'suave',
    color: '#60A5FA',
    descripcion: 'para romper el hielo',
  },
  atrevido: {
    label: 'atrevido',
    color: '#F472B6',
    descripcion: 'sube la temperatura',
  },
  extremo: {
    label: 'extremo',
    color: '#F97316',
    descripcion: 'sin filtros ni límites',
  },
} as const;

export const YO_NUNCA_INICIALES: YoNuncaFrase[] = [
  // ─── SUAVE ─────────────────────────────────────────────────────────────
  { id: 'yn_s1',  texto: 'me he caído en público y fingí que fue a propósito',  nivel: 'suave', activo: true },
  { id: 'yn_s2',  texto: 'he comido comida caída al suelo',                      nivel: 'suave', activo: true },
  { id: 'yn_s3',  texto: 'me he perdido en una ciudad que conozco bien',         nivel: 'suave', activo: true },
  { id: 'yn_s4',  texto: 'he mentido sobre haber leído un libro',                nivel: 'suave', activo: true },
  { id: 'yn_s5',  texto: 'he cantado a todo volumen solo en el auto',            nivel: 'suave', activo: true },
  { id: 'yn_s6',  texto: 'me he quedado dormido en clase o en el trabajo',       nivel: 'suave', activo: true },
  { id: 'yn_s7',  texto: 'he mandado un mensaje a la persona equivocada',        nivel: 'suave', activo: true },
  { id: 'yn_s8',  texto: 'he llorado viendo una película animada',               nivel: 'suave', activo: true },
  { id: 'yn_s9',  texto: 'he hablado solo en público sin darme cuenta',          nivel: 'suave', activo: true },
  { id: 'yn_s10', texto: 'he comido helado a las 3 de la mañana',                nivel: 'suave', activo: true },
  { id: 'yn_s11', texto: 'me he inventado excusas para no salir de casa',        nivel: 'suave', activo: true },
  { id: 'yn_s12', texto: 'he roto algo en casa y lo culpé a otro',               nivel: 'suave', activo: true },
  { id: 'yn_s13', texto: 'he stalkeado redes sociales de alguien que ni conozco', nivel: 'suave', activo: true },
  { id: 'yn_s14', texto: 'he fingido no escuchar a alguien que me hablaba',      nivel: 'suave', activo: true },
  { id: 'yn_s15', texto: 'me he puesto la misma ropa varios días seguidos',      nivel: 'suave', activo: true },
  { id: 'yn_s16', texto: 'he guardado rencor por algo ridículo',                  nivel: 'suave', activo: true },
  { id: 'yn_s17', texto: 'he olvidado el cumpleaños de alguien importante',      nivel: 'suave', activo: true },
  { id: 'yn_s18', texto: 'he actuado como si no viera a alguien en la calle',    nivel: 'suave', activo: true },
  { id: 'yn_s19', texto: 'he pedido una pizza y me la comí solo en secreto',     nivel: 'suave', activo: true },
  { id: 'yn_s20', texto: 'me he puesto a bailar cuando no me veía nadie',        nivel: 'suave', activo: true },

  // ─── ATREVIDO ──────────────────────────────────────────────────────────
  { id: 'yn_a1',  texto: 'he ligado con más de una persona el mismo día',        nivel: 'atrevido', activo: true },
  { id: 'yn_a2',  texto: 'he dado un beso de película sin planearlo',            nivel: 'atrevido', activo: true },
  { id: 'yn_a3',  texto: 'he enviado una foto comprometedora por error',         nivel: 'atrevido', activo: true },
  { id: 'yn_a4',  texto: 'he besado a alguien dentro de este grupo',             nivel: 'atrevido', activo: true },
  { id: 'yn_a5',  texto: 'he salido con dos personas al mismo tiempo',           nivel: 'atrevido', activo: true },
  { id: 'yn_a6',  texto: 'me han dado mi número de teléfono de forma inesperada', nivel: 'atrevido', activo: true },
  { id: 'yn_a7',  texto: 'he mentido sobre mi edad para ligar',                  nivel: 'atrevido', activo: true },
  { id: 'yn_a8',  texto: 'he coqueteado con alguien solo para obtener algo',     nivel: 'atrevido', activo: true },
  { id: 'yn_a9',  texto: 'he bailado de manera muy sugerente en público',        nivel: 'atrevido', activo: true },
  { id: 'yn_a10', texto: 'he mandado un mensaje borracho que lamenté al día siguiente', nivel: 'atrevido', activo: true },
  { id: 'yn_a11', texto: 'he terminado con alguien por texto o chat',            nivel: 'atrevido', activo: true },
  { id: 'yn_a12', texto: 'he tenido una crush dentro de este grupo',             nivel: 'atrevido', activo: true },
  { id: 'yn_a13', texto: 'me han cachado viendo a alguien fijamente',            nivel: 'atrevido', activo: true },
  { id: 'yn_a14', texto: 'he fingido estar borracho para hacer algo que quería', nivel: 'atrevido', activo: true },
  { id: 'yn_a15', texto: 'he usado a alguien para ponerle celoso a otro',        nivel: 'atrevido', activo: true },
  { id: 'yn_a16', texto: 'he bloqueado a alguien después de una cita',           nivel: 'atrevido', activo: true },
  { id: 'yn_a17', texto: 'he compartido cama con alguien de este grupo',         nivel: 'atrevido', activo: true },
  { id: 'yn_a18', texto: 'he dicho "te quiero" sin sentirlo de verdad',          nivel: 'atrevido', activo: true },
  { id: 'yn_a19', texto: 'he ligado con el/la ex de un amigo o amiga',           nivel: 'atrevido', activo: true },
  { id: 'yn_a20', texto: 'me han cachado revisando el celular de alguien',       nivel: 'atrevido', activo: true },

  // ─── EXTREMO ───────────────────────────────────────────────────────────
  { id: 'yn_e1',  texto: 'he hecho algo vergonzoso completamente desnudo',       nivel: 'extremo', activo: false },
  { id: 'yn_e2',  texto: 'he tenido intimidad en un lugar público',              nivel: 'extremo', activo: false },
  { id: 'yn_e3',  texto: 'he enviado fotos que jamás le mostraría a mi mamá',    nivel: 'extremo', activo: false },
  { id: 'yn_e4',  texto: 'he tenido sueños hot con alguien de este grupo',       nivel: 'extremo', activo: false },
  { id: 'yn_e5',  texto: 'me han cachado en una situación muy comprometedora',   nivel: 'extremo', activo: false },
  { id: 'yn_e6',  texto: 'he hecho algo solo para impresionar en la cama',       nivel: 'extremo', activo: false },
  { id: 'yn_e7',  texto: 'he besado a más de tres personas en una misma noche',  nivel: 'extremo', activo: false },
  { id: 'yn_e8',  texto: 'he tenido algo con alguien en una relación',           nivel: 'extremo', activo: false },
  { id: 'yn_e9',  texto: 'he grabado o fotografiado algo que debería borrarse',  nivel: 'extremo', activo: false },
  { id: 'yn_e10', texto: 'he hecho una apuesta que terminó muy mal',             nivel: 'extremo', activo: false },
  { id: 'yn_e11', texto: 'he actuado de manera muy diferente estando borracho',  nivel: 'extremo', activo: false },
  { id: 'yn_e12', texto: 'he tenido que escapar de la casa de alguien al amanecer', nivel: 'extremo', activo: false },
  { id: 'yn_e13', texto: 'me han dicho "nunca lo/la había visto así" sobre mí',  nivel: 'extremo', activo: false },
  { id: 'yn_e14', texto: 'he hecho algo picante en un vehículo en movimiento',   nivel: 'extremo', activo: false },
  { id: 'yn_e15', texto: 'he estado en una situación de la que jamás hablaré... hasta ahora', nivel: 'extremo', activo: false },
];
