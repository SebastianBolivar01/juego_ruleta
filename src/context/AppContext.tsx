import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Reto, RETOS_INICIALES } from '../data/retos';
import { PreguntaVerdad, VERDADES_INICIALES } from '../data/verdad';
import { YoNuncaFrase, YO_NUNCA_INICIALES } from '../data/yonunca';
import { DilemaQuePrefieres, QUE_PREFIERES_INICIALES } from '../data/queprefieres';

export interface Participante {
  id: string;
  nombre: string;
  color: string;
  genero: 'hombre' | 'mujer';
}

const COLORES_RULETA = [
  '#E11D48', // Rose Red
  '#7C3AED', // Violet
  '#2563EB', // Blue
  '#DB2777', // Deep Pink
  '#059669', // Emerald
  '#D97706', // Amber
  '#9333EA', // Purple
  '#DC2626', // Red
  '#4F46E5', // Indigo
  '#0284C7', // Sky Blue
  '#C026D3', // Fuchsia
  '#0D9488', // Teal
];

interface AppContextType {
  participantes: Participante[];
  retos: Reto[];
  categoriasActivas: Record<string, boolean>;
  agregarParticipante: (nombre: string, genero: 'hombre' | 'mujer') => void;
  eliminarParticipante: (id: string) => void;
  toggleReto: (id: string) => void;
  toggleCategoria: (categoria: string) => void;
  getRetosActivos: () => Reto[];
  getRetoAleatorio: (ganador: Participante) => { texto: string; categoria: string } | null;

  // Verdad o Shot
  verdades: PreguntaVerdad[];
  nivelesVerdadActivos: Record<string, boolean>;
  toggleVerdad: (id: string) => void;
  toggleNivelVerdad: (nivel: string) => void;
  getVerdadesActivas: () => PreguntaVerdad[];

  // Yo Nunca
  yoNunca: YoNuncaFrase[];
  nivelesYoNuncaActivos: Record<string, boolean>;
  toggleYoNunca: (id: string) => void;
  toggleNivelYoNunca: (nivel: string) => void;
  getYoNuncaActivas: () => YoNuncaFrase[];

  // ¿Qué Prefieres?
  quePrefieres: DilemaQuePrefieres[];
  nivelesQuePrefieresActivos: Record<string, boolean>;
  toggleQuePrefieres: (id: string) => void;
  toggleNivelQuePrefieres: (nivel: string) => void;
  getQuePrefieresActivas: () => DilemaQuePrefieres[];
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [participantes, setParticipantes] = useState<Participante[]>([
    { id: '1', nombre: 'Carlos', color: COLORES_RULETA[0], genero: 'hombre' },
    { id: '2', nombre: 'Sofía', color: COLORES_RULETA[1], genero: 'mujer' },
    { id: '3', nombre: 'Andrés', color: COLORES_RULETA[2], genero: 'hombre' },
    { id: '4', nombre: 'Laura', color: COLORES_RULETA[3], genero: 'mujer' },
  ]);

  const [retos, setRetos] = useState<Reto[]>(RETOS_INICIALES);

  const [categoriasActivas, setCategoriasActivas] = useState<Record<string, boolean>>({
    gracioso: true,
    fisico: true,
    social: true,
    mental: false,
    creativo: false,
    hot: false, // Por defecto desactivado por seguridad
  });

  const [verdades, setVerdades] = useState<PreguntaVerdad[]>(VERDADES_INICIALES);
  const [nivelesVerdadActivos, setNivelesVerdadActivos] = useState<Record<string, boolean>>({
    suave: true,
    fuerte: true,
    extremo: false,
  });

  const [yoNunca, setYoNunca] = useState<YoNuncaFrase[]>(YO_NUNCA_INICIALES);
  const [nivelesYoNuncaActivos, setNivelesYoNuncaActivos] = useState<Record<string, boolean>>({
    suave: true,
    atrevido: true,
    extremo: false,
  });

  const [quePrefieres, setQuePrefieres] = useState<DilemaQuePrefieres[]>(QUE_PREFIERES_INICIALES);
  const [nivelesQuePrefieresActivos, setNivelesQuePrefieresActivos] = useState<Record<string, boolean>>({
    suave: true,
    picante: true,
    extremo: false,
  });

  const agregarParticipante = (nombre: string, genero: 'hombre' | 'mujer') => {
    const id = Date.now().toString();
    const colorIndex = participantes.length % COLORES_RULETA.length;
    setParticipantes(prev => [
      ...prev,
      { id, nombre: nombre.trim(), color: COLORES_RULETA[colorIndex], genero },
    ]);
  };

  const eliminarParticipante = (id: string) => {
    setParticipantes(prev => prev.filter(p => p.id !== id));
  };

  const toggleReto = (id: string) => {
    setRetos(prev =>
      prev.map(r => (r.id === id ? { ...r, activo: !r.activo } : r))
    );
  };

  const toggleCategoria = (categoria: string) => {
    setCategoriasActivas(prev => ({
      ...prev,
      [categoria]: !prev[categoria],
    }));
  };

  const getRetosActivos = () => {
    // Filtra los retos que están activos y cuya categoría está activa
    return retos.filter(r => r.activo && categoriasActivas[r.categoria]);
  };

  const toggleVerdad = (id: string) => {
    setVerdades(prev => prev.map(v => (v.id === id ? { ...v, activo: !v.activo } : v)));
  };

  const toggleNivelVerdad = (nivel: string) => {
    setNivelesVerdadActivos(prev => ({ ...prev, [nivel]: !prev[nivel] }));
  };

  const getVerdadesActivas = () => {
    return verdades.filter(v => v.activo && nivelesVerdadActivos[v.nivel]);
  };

  const toggleYoNunca = (id: string) => {
    setYoNunca(prev => prev.map(f => (f.id === id ? { ...f, activo: !f.activo } : f)));
  };

  const toggleNivelYoNunca = (nivel: string) => {
    setNivelesYoNuncaActivos(prev => ({ ...prev, [nivel]: !prev[nivel] }));
  };

  const getYoNuncaActivas = () => {
    return yoNunca.filter(f => f.activo && nivelesYoNuncaActivos[f.nivel]);
  };

  const toggleQuePrefieres = (id: string) => {
    setQuePrefieres(prev => prev.map(d => (d.id === id ? { ...d, activo: !d.activo } : d)));
  };

  const toggleNivelQuePrefieres = (nivel: string) => {
    setNivelesQuePrefieresActivos(prev => ({ ...prev, [nivel]: !prev[nivel] }));
  };

  const getQuePrefieresActivas = () => {
    return quePrefieres.filter(d => d.activo && nivelesQuePrefieresActivos[d.nivel]);
  };

  const getRetoAleatorio = (ganador: Participante): { texto: string; categoria: string } | null => {
    const activos = getRetosActivos();
    if (activos.length === 0) return null;

    const reto = activos[Math.floor(Math.random() * activos.length)];
    let textoFormateado = reto.texto;

    // Procesar placeholders dinámicos para categoría "hot" u otras interacciones
    if (textoFormateado.includes('{opuesto}')) {
      const generoBuscado = ganador.genero === 'hombre' ? 'mujer' : 'hombre';
      const candidatosOpuestos = participantes.filter(
        p => p.genero === generoBuscado && p.id !== ganador.id
      );

      if (candidatosOpuestos.length > 0) {
        const opuestoSeleccionado =
          candidatosOpuestos[Math.floor(Math.random() * candidatosOpuestos.length)];
        textoFormateado = textoFormateado.replace('{opuesto}', opuestoSeleccionado.nombre);
      } else {
        // Fallback si no hay nadie del sexo opuesto
        const otrosCandidatos = participantes.filter(p => p.id !== ganador.id);
        if (otrosCandidatos.length > 0) {
          const candidatoAzar = otrosCandidatos[Math.floor(Math.random() * otrosCandidatos.length)];
          textoFormateado = textoFormateado.replace('{opuesto}', candidatoAzar.nombre);
        } else {
          textoFormateado = textoFormateado.replace('{opuesto}', 'un participante del grupo');
        }
      }
    }

    return {
      texto: textoFormateado,
      categoria: reto.categoria,
    };
  };

  return (
    <AppContext.Provider
      value={{
        participantes,
        retos,
        categoriasActivas,
        agregarParticipante,
        eliminarParticipante,
        toggleReto,
        toggleCategoria,
        getRetosActivos,
        getRetoAleatorio,
        verdades,
        nivelesVerdadActivos,
        toggleVerdad,
        toggleNivelVerdad,
        getVerdadesActivas,
        yoNunca,
        nivelesYoNuncaActivos,
        toggleYoNunca,
        toggleNivelYoNunca,
        getYoNuncaActivas,
        quePrefieres,
        nivelesQuePrefieresActivos,
        toggleQuePrefieres,
        toggleNivelQuePrefieres,
        getQuePrefieresActivas,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
