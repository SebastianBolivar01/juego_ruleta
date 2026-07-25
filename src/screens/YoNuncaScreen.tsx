import React, { useState, useRef, useEffect } from 'react';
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
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types/navigation';
import { NIVELES_YO_NUNCA } from '../data/yonunca';

const { width } = Dimensions.get('window');

const ACCENT = '#60A5FA';

type YoNuncaScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'YoNunca'>;
};

export default function YoNuncaScreen({ navigation }: YoNuncaScreenProps) {
  const insets = useSafeAreaInsets();
  const { participantes, getYoNuncaActivas } = useApp();

  const [turnoIndex, setTurnoIndex] = useState(0);
  const [fraseActual, setFraseActual] = useState<{ texto: string; nivel: string } | null>(null);
  const [shots, setShots] = useState<Record<string, number>>(
    () => Object.fromEntries(participantes.map(p => [p.id, 0]))
  );
  const [rondas, setRondas] = useState(1);

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.92)).current;
  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const cardOpacityAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const frases = getYoNuncaActivas();

  // Historial para no repetir frases seguidas
  const usedIndicesRef = useRef<Set<number>>(new Set());

  const getRandomFrase = () => {
    if (frases.length === 0) return null;
    // Reset historial cuando se usan todas las frases
    if (usedIndicesRef.current.size >= frases.length) {
      usedIndicesRef.current.clear();
    }
    let randomIndex: number;
    let attempts = 0;
    do {
      randomIndex = Math.floor(Math.random() * frases.length);
      attempts++;
    } while (usedIndicesRef.current.has(randomIndex) && attempts < 50);
    usedIndicesRef.current.add(randomIndex);
    const f = frases[randomIndex];
    return { texto: f.texto, nivel: f.nivel };
  };

  useEffect(() => {
    const primera = getRandomFrase();
    setFraseActual(primera);

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 8, tension: 40, useNativeDriver: true }),
    ]).start();

    // Pulso suave en el emoji central
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const jugadorActual = participantes[turnoIndex];

  const siguiente = () => {
    // Salida de tarjeta
    Animated.parallel([
      Animated.timing(cardSlideAnim, {
        toValue: -width,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacityAnim, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start(() => {
      const nextTurnoIndex = (turnoIndex + 1) % participantes.length;
      const siguienteRonda = nextTurnoIndex === 0 ? rondas + 1 : rondas;

      setTurnoIndex(nextTurnoIndex);
      setFraseActual(getRandomFrase());
      if (nextTurnoIndex === 0) setRondas(siguienteRonda);

      // Entrada nueva tarjeta
      cardSlideAnim.setValue(width);
      Animated.parallel([
        Animated.spring(cardSlideAnim, {
          toValue: 0,
          friction: 7,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacityAnim, {
          toValue: 1,
          duration: 280,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const sumarShot = (playerId: string) => {
    setShots(prev => ({ ...prev, [playerId]: (prev[playerId] ?? 0) + 1 }));
  };

  if (!jugadorActual || !fraseActual) return null;

  const nivelColor =
    NIVELES_YO_NUNCA[fraseActual.nivel as keyof typeof NIVELES_YO_NUNCA]?.color ?? ACCENT;

  const totalShots = Object.values(shots).reduce((a, b) => a + b, 0);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>yo nunca</Text>
          <Text style={styles.headerRonda}>ronda {rondas}</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.totalShotsLabel}>shots</Text>
          <Text style={styles.totalShotsValue}>{totalShots}</Text>
        </View>
      </View>

      <Animated.View
        style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      >
        {/* Jugador actual */}
        <View style={styles.turnContainer}>
          <Text style={styles.turnLabel}>lee la frase</Text>
          <Text style={[styles.playerName, { color: jugadorActual.color }]}>
            {jugadorActual.nombre}
          </Text>
        </View>

        {/* Tarjeta principal */}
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
          {/* Badge de nivel */}
          <View style={[styles.nivelBadge, { backgroundColor: nivelColor + '18' }]}>
            <View style={[styles.nivelDot, { backgroundColor: nivelColor }]} />
            <Text style={[styles.nivelText, { color: nivelColor }]}>{fraseActual.nivel}</Text>
          </View>

          {/* "Yo nunca..." */}
          <Animated.Text style={[styles.prefix, { transform: [{ scale: pulseAnim }] }]}>
            🥃
          </Animated.Text>
          <Text style={styles.prefixLabel}>yo nunca...</Text>
          <Text style={styles.fraseText}>{fraseActual.texto}</Text>
        </Animated.View>

        {/* Instrucción */}
        <Text style={styles.instruccion}>
          si lo hiciste, toma un shot 🥃
        </Text>

        {/* Contador de shots por jugador */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shotsRow}
          style={styles.shotsScroll}
        >
          {participantes.map(p => (
            <TouchableOpacity
              key={p.id}
              style={[
                styles.playerShot,
                shots[p.id] > 0 && { borderColor: p.color + '80', backgroundColor: p.color + '14' },
              ]}
              onPress={() => sumarShot(p.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.playerDot, { backgroundColor: p.color }]} />
              <Text style={styles.playerShotName} numberOfLines={1}>{p.nombre}</Text>
              <View style={[styles.shotBadge, shots[p.id] > 0 && { backgroundColor: p.color }]}>
                <Text style={[styles.shotBadgeText, shots[p.id] > 0 && { color: '#0A0A0F' }]}>
                  {shots[p.id]}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Botón Siguiente */}
        <TouchableOpacity style={styles.nextBtn} onPress={siguiente} activeOpacity={0.8}>
          <Text style={styles.nextBtnText}>siguiente →</Text>
        </TouchableOpacity>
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
    fontSize: 16,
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
  headerRight: {
    width: 48,
    alignItems: 'center',
  },
  totalShotsLabel: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  totalShotsValue: {
    color: ACCENT,
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 24,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  turnContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  turnLabel: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
    marginBottom: 6,
  },
  playerName: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#111118',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(96,165,250,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 240,
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 10,
  },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    position: 'absolute',
    top: 18,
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
  prefix: {
    fontSize: 42,
    marginTop: 16,
    marginBottom: 4,
  },
  prefixLabel: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
    marginBottom: 14,
  },
  fraseText: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 20,
    lineHeight: 30,
    fontWeight: '600',
    textAlign: 'center',
  },
  instruccion: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 12,
    textAlign: 'center',
    letterSpacing: 0.5,
    textTransform: 'lowercase',
    marginTop: 4,
  },
  shotsScroll: {
    flexGrow: 0,
  },
  shotsRow: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 4,
  },
  playerShot: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    gap: 6,
  },
  playerDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  playerShotName: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    fontWeight: '500',
    maxWidth: 70,
  },
  shotBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shotBadgeText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    fontWeight: '700',
  },
  nextBtn: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  nextBtnText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'lowercase',
  },
});
