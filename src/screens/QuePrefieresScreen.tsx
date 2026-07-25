import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp, Participante } from '../context/AppContext';
import { RootStackParamList } from '../types/navigation';
import { NIVELES_QUE_PREFIERES } from '../data/queprefieres';

const { width } = Dimensions.get('window');
const ACCENT = '#FBBF24';
const COLOR_A = '#EF4444'; // Red for Option A
const COLOR_B = '#3B82F6'; // Blue for Option B

type QuePrefieresScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'QuePrefieres'>;
};

type GamePhase = 'votando' | 'resultado';
type VotoOpcion = 'A' | 'B' | null;

export default function QuePrefieresScreen({ navigation }: QuePrefieresScreenProps) {
  const insets = useSafeAreaInsets();
  const { participantes, getQuePrefieresActivas } = useApp();

  const dilemasActivos = getQuePrefieresActivas();
  const usedIdsRef = useRef<Set<string>>(new Set());

  const getRandomDilema = useCallback(() => {
    if (dilemasActivos.length === 0) return null;
    if (usedIdsRef.current.size >= dilemasActivos.length) {
      usedIdsRef.current.clear();
    }
    const disponibles = dilemasActivos.filter(d => !usedIdsRef.current.has(d.id));
    const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];
    usedIdsRef.current.add(elegido.id);
    return elegido;
  }, [dilemasActivos]);

  const [fase, setFase] = useState<GamePhase>('votando');
  const [dilemaActual, setDilemaActual] = useState(() => getRandomDilema());
  const [votos, setVotos] = useState<Record<string, VotoOpcion>>(
    () => Object.fromEntries(participantes.map(p => [p.id, null]))
  );
  const [totalRondas, setTotalRondas] = useState(1);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.94)).current;
  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const cardOpacityAnim = useRef(new Animated.Value(1)).current;

  // Result animations
  const barAWidth = useRef(new Animated.Value(50)).current;
  const resultOpacity = useRef(new Animated.Value(0)).current;
  const resultScale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 8, tension: 40, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleVotar = (jugadorId: string, opcion: 'A' | 'B') => {
    if (fase !== 'votando') return;
    setVotos(prev => ({
      ...prev,
      [jugadorId]: prev[jugadorId] === opcion ? null : opcion,
    }));
  };

  const totalVotos = Object.values(votos).filter(v => v !== null).length;
  const votosA = Object.values(votos).filter(v => v === 'A').length;
  const votosB = Object.values(votos).filter(v => v === 'B').length;

  const handleRevelar = () => {
    setFase('resultado');
    const pctA = totalVotos > 0 ? (votosA / totalVotos) * 100 : 50;

    Animated.parallel([
      Animated.timing(barAWidth, {
        toValue: pctA,
        duration: 800,
        useNativeDriver: false,
      }),
      Animated.timing(resultOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(resultScale, {
        toValue: 1,
        friction: 6,
        tension: 50,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSiguiente = () => {
    barAWidth.setValue(50);
    resultOpacity.setValue(0);
    resultScale.setValue(0.9);

    Animated.parallel([
      Animated.timing(cardSlideAnim, { toValue: -width, duration: 280, useNativeDriver: true }),
      Animated.timing(cardOpacityAnim, { toValue: 0, duration: 280, useNativeDriver: true }),
    ]).start(() => {
      setFase('votando');
      setVotos(Object.fromEntries(participantes.map(p => [p.id, null])));
      setDilemaActual(getRandomDilema());
      setTotalRondas(prev => prev + 1);

      cardSlideAnim.setValue(width);
      Animated.parallel([
        Animated.spring(cardSlideAnim, { toValue: 0, friction: 7, tension: 40, useNativeDriver: true }),
        Animated.timing(cardOpacityAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
      ]).start();
    });
  };

  if (!dilemaActual) return null;

  const nivelColor =
    NIVELES_QUE_PREFIERES[dilemaActual.nivel as keyof typeof NIVELES_QUE_PREFIERES]?.color ?? ACCENT;

  // Determine minority / drinking rule
  let minoríaOpcion: 'A' | 'B' | 'empate' | 'nadie' = 'nadie';
  if (votosA > 0 && votosB > 0) {
    if (votosA < votosB) minoríaOpcion = 'A';
    else if (votosB < votosA) minoríaOpcion = 'B';
    else minoríaOpcion = 'empate';
  } else if (votosA > 0 || votosB > 0) {
    // Only one option was voted for
    minoríaOpcion = 'empate';
  }

  const castigados: Participante[] =
    minoríaOpcion === 'A'
      ? participantes.filter(p => votos[p.id] === 'A')
      : minoríaOpcion === 'B'
      ? participantes.filter(p => votos[p.id] === 'B')
      : minoríaOpcion === 'empate'
      ? participantes.filter(p => votos[p.id] !== null)
      : [];

  const pctCalculadoA = totalVotos > 0 ? Math.round((votosA / totalVotos) * 100) : 50;
  const pctCalculadoB = totalVotos > 0 ? 100 - pctCalculadoA : 50;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>¿qué prefieres?</Text>
          <Text style={styles.headerRonda}>dilema #{totalRondas}</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <Animated.View
        style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        {/* Tarjeta de Opciones A vs B */}
        <Animated.View
          style={[
            styles.card,
            {
              borderColor: nivelColor + '40',
              opacity: cardOpacityAnim,
              transform: [{ translateX: cardSlideAnim }],
            },
          ]}
        >
          <View style={[styles.nivelBadge, { backgroundColor: nivelColor + '18' }]}>
            <View style={[styles.nivelDot, { backgroundColor: nivelColor }]} />
            <Text style={[styles.nivelText, { color: nivelColor }]}>{dilemaActual.nivel}</Text>
          </View>

          {/* Opción A */}
          <View style={[styles.opcionBox, styles.opcionBoxA]}>
            <Text style={styles.opcionTagA}>A</Text>
            <Text style={styles.opcionTexto}>{dilemaActual.opcionA}</Text>
          </View>

          <Text style={styles.versus}>— Ó —</Text>

          {/* Opción B */}
          <View style={[styles.opcionBox, styles.opcionBoxB]}>
            <Text style={styles.opcionTagB}>B</Text>
            <Text style={styles.opcionTexto}>{dilemaActual.opcionB}</Text>
          </View>
        </Animated.View>

        {/* FASE VOTANDO */}
        {fase === 'votando' && (
          <View style={styles.votingSection}>
            <Text style={styles.instruccion}>cada jugador elige su opción (A o B)</Text>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.jugadoresList}
            >
              {participantes.map(p => {
                const votoP = votos[p.id];
                return (
                  <View key={p.id} style={styles.jugadorRow}>
                    <View style={styles.jugadorInfo}>
                      <View style={[styles.jugadorDot, { backgroundColor: p.color }]} />
                      <Text style={styles.jugadorNombre} numberOfLines={1}>{p.nombre}</Text>
                    </View>

                    <View style={styles.voteButtons}>
                      <TouchableOpacity
                        style={[
                          styles.voteBtn,
                          styles.voteBtnA,
                          votoP === 'A' && styles.voteBtnAActive,
                        ]}
                        onPress={() => handleVotar(p.id, 'A')}
                        activeOpacity={0.7}
                      >
                        <Text style={[styles.voteBtnText, votoP === 'A' && styles.voteBtnTextActive]}>A</Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[
                          styles.voteBtn,
                          styles.voteBtnB,
                          votoP === 'B' && styles.voteBtnBActive,
                        ]}
                        onPress={() => handleVotar(p.id, 'B')}
                        activeOpacity={0.7}
                      >
                        <Text style={[styles.voteBtnText, votoP === 'B' && styles.voteBtnTextActive]}>B</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              })}
            </ScrollView>

            <TouchableOpacity
              style={[styles.revelarBtn, totalVotos === 0 && styles.revelarBtnDisabled]}
              onPress={handleRevelar}
              disabled={totalVotos === 0}
              activeOpacity={0.8}
            >
              <Text style={[styles.revelarBtnText, totalVotos === 0 && styles.revelarBtnTextDisabled]}>
                revelar minoría ({totalVotos}/{participantes.length}) →
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* FASE RESULTADO */}
        {fase === 'resultado' && (
          <Animated.View
            style={[
              styles.resultadoSection,
              { opacity: resultOpacity, transform: [{ scale: resultScale }] },
            ]}
          >
            {/* Barra Porcentual */}
            <View style={styles.barContainer}>
              <Animated.View
                style={[
                  styles.barA,
                  {
                    width: barAWidth.interpolate({
                      inputRange: [0, 100],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              >
                <Text style={styles.barText}>{pctCalculadoA}% A</Text>
              </Animated.View>

              <View style={styles.barB}>
                <Text style={styles.barText}>{pctCalculadoB}% B</Text>
              </View>
            </View>

            {/* Banner de castigo */}
            <View style={styles.penaltyCard}>
              {minoríaOpcion === 'empate' ? (
                <>
                  <Text style={styles.penaltyEmoji}>🍻</Text>
                  <Text style={styles.penaltyTitle}>¡EMPATE TOTAL!</Text>
                  <Text style={styles.penaltySub}>Todos los que votaron beben 1 shot</Text>
                </>
              ) : minoríaOpcion !== 'nadie' ? (
                <>
                  <Text style={styles.penaltyEmoji}>🥃</Text>
                  <Text style={styles.penaltyTitle}>
                    LA MINORÍA ES LA OPCIÓN {minoríaOpcion}
                  </Text>
                  <Text style={styles.penaltySub}>Los siguientes jugadores beben 1 shot:</Text>
                </>
              ) : (
                <>
                  <Text style={styles.penaltyEmoji}>😇</Text>
                  <Text style={styles.penaltyTitle}>Nadie bebió</Text>
                </>
              )}

              {/* Lista de castigados */}
              {castigados.length > 0 && (
                <View style={styles.castigadosList}>
                  {castigados.map(p => (
                    <View key={p.id} style={[styles.castigadoChip, { borderColor: p.color + '60' }]}>
                      <View style={[styles.castigadoDot, { backgroundColor: p.color }]} />
                      <Text style={styles.castigadoNombre}>{p.nombre}</Text>
                      <Text style={styles.shotIcon}>🥃</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>

            <TouchableOpacity style={styles.siguienteBtn} onPress={handleSiguiente} activeOpacity={0.8}>
              <Text style={styles.siguienteBtnText}>siguiente dilema →</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 24,
    fontWeight: '300',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
  },
  headerRonda: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'lowercase',
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  // Card
  card: {
    backgroundColor: '#111118',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(251,191,36,0.2)',
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 16,
  },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 14,
    gap: 5,
  },
  nivelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  nivelText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  opcionBox: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    position: 'relative',
  },
  opcionBoxA: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  opcionBoxB: {
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  opcionTagA: {
    position: 'absolute',
    top: 10,
    right: 14,
    color: COLOR_A,
    fontSize: 12,
    fontWeight: '900',
    opacity: 0.7,
  },
  opcionTagB: {
    position: 'absolute',
    top: 10,
    right: 14,
    color: COLOR_B,
    fontSize: 12,
    fontWeight: '900',
    opacity: 0.7,
  },
  opcionTexto: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
    paddingRight: 16,
  },
  versus: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.25)',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    marginVertical: 10,
  },
  // Votación
  votingSection: {
    flex: 1,
    justifyContent: 'space-between',
  },
  instruccion: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 12,
    letterSpacing: 1,
    textTransform: 'lowercase',
    textAlign: 'center',
    marginBottom: 10,
  },
  jugadoresList: {
    gap: 8,
    paddingBottom: 8,
  },
  jugadorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  jugadorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  jugadorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  jugadorNombre: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
  },
  voteButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  voteBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  voteBtnA: {
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  voteBtnAActive: {
    backgroundColor: COLOR_A,
    borderColor: COLOR_A,
  },
  voteBtnB: {
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  voteBtnBActive: {
    backgroundColor: COLOR_B,
    borderColor: COLOR_B,
  },
  voteBtnText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
    fontWeight: '800',
  },
  voteBtnTextActive: {
    color: '#FFFFFF',
  },
  revelarBtn: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  revelarBtnDisabled: {
    backgroundColor: 'rgba(251,191,36,0.15)',
  },
  revelarBtnText: {
    color: '#0A0A0F',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  revelarBtnTextDisabled: {
    color: 'rgba(255,255,255,0.2)',
  },
  // Resultado
  resultadoSection: {
    flex: 1,
    justifyContent: 'space-between',
  },
  barContainer: {
    height: 40,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    backgroundColor: COLOR_B,
    marginBottom: 16,
  },
  barA: {
    backgroundColor: COLOR_A,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  barB: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
  penaltyCard: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  penaltyEmoji: {
    fontSize: 44,
    marginBottom: 6,
  },
  penaltyTitle: {
    color: ACCENT,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 4,
  },
  penaltySub: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
  },
  castigadosList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  castigadoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    gap: 6,
  },
  castigadoDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  castigadoNombre: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '600',
  },
  shotIcon: {
    fontSize: 12,
  },
  siguienteBtn: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 12,
  },
  siguienteBtnText: {
    color: '#0A0A0F',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'lowercase',
  },
});
