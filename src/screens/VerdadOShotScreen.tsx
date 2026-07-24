import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { RootStackParamList } from '../types/navigation';
import { NIVELES_VERDAD } from '../data/verdad';

const { width } = Dimensions.get('window');

type VerdadOShotScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'VerdadOShot'>;
};

export default function VerdadOShotScreen({ navigation }: VerdadOShotScreenProps) {
  const insets = useSafeAreaInsets();
  const { participantes, getVerdadesActivas } = useApp();
  
  const [turnoIndex, setTurnoIndex] = useState(0);
  const [preguntaActual, setPreguntaActual] = useState<{ texto: string; nivel: string } | null>(null);

  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const cardSlideAnim = useRef(new Animated.Value(0)).current;
  const cardOpacityAnim = useRef(new Animated.Value(1)).current;

  const verdades = getVerdadesActivas();

  const cargarNuevaPregunta = () => {
    if (verdades.length === 0) return;
    const randomIndex = Math.floor(Math.random() * verdades.length);
    const verdad = verdades[randomIndex];
    setPreguntaActual({ texto: verdad.texto, nivel: verdad.nivel });
  };

  useEffect(() => {
    cargarNuevaPregunta();
    
    // Animación de entrada inicial
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 8, tension: 40, useNativeDriver: true }),
    ]).start();
  }, []);

  const jugadorActual = participantes[turnoIndex];

  const siguienteTurno = (action: 'verdad' | 'shot') => {
    // Animación de salida de la tarjeta
    Animated.parallel([
      Animated.timing(cardSlideAnim, {
        toValue: action === 'verdad' ? width : -width,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Avanzar turno
      setTurnoIndex((prev) => (prev + 1) % participantes.length);
      cargarNuevaPregunta();
      
      // Resetear posición de la tarjeta para entrar
      cardSlideAnim.setValue(action === 'verdad' ? -width : width);
      
      // Animación de entrada de la nueva tarjeta
      Animated.parallel([
        Animated.spring(cardSlideAnim, {
          toValue: 0,
          friction: 7,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(cardOpacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  if (!jugadorActual || !preguntaActual) return null;

  const nivelColor = NIVELES_VERDAD[preguntaActual.nivel as keyof typeof NIVELES_VERDAD]?.color || '#fff';

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>verdad o shot</Text>
        <View style={{ width: 40 }} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        
        {/* Turno Info */}
        <View style={styles.turnContainer}>
          <Text style={styles.turnLabel}>es el turno de</Text>
          <Text style={[styles.playerName, { color: jugadorActual.color }]}>
            {jugadorActual.nombre}
          </Text>
        </View>

        {/* Tarjeta de Pregunta */}
        <Animated.View 
          style={[
            styles.card, 
            { 
              borderColor: nivelColor + '40',
              opacity: cardOpacityAnim,
              transform: [{ translateX: cardSlideAnim }]
            }
          ]}
        >
          <View style={[styles.nivelBadge, { backgroundColor: nivelColor + '20' }]}>
            <View style={[styles.nivelDot, { backgroundColor: nivelColor }]} />
            <Text style={[styles.nivelText, { color: nivelColor }]}>
              {preguntaActual.nivel}
            </Text>
          </View>
          
          <Text style={styles.preguntaText}>
            {preguntaActual.texto}
          </Text>
        </Animated.View>

        {/* Botones de Acción */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={[styles.actionBtn, styles.shotBtn]} 
            onPress={() => siguienteTurno('shot')}
            activeOpacity={0.8}
          >
            <Text style={styles.btnEmoji}>🥃</Text>
            <Text style={styles.shotBtnText}>tomar shot</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionBtn, styles.verdadBtn]} 
            onPress={() => siguienteTurno('verdad')}
            activeOpacity={0.8}
          >
            <Text style={styles.btnEmoji}>✅</Text>
            <Text style={styles.verdadBtnText}>decir la verdad</Text>
          </TouchableOpacity>
        </View>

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
    paddingVertical: 16,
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
  headerTitle: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
    justifyContent: 'space-between',
  },
  turnContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  turnLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
    marginBottom: 8,
  },
  playerName: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#111118',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 280,
    marginVertical: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  nivelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    position: 'absolute',
    top: 20,
    gap: 6,
  },
  nivelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  nivelText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  preguntaText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 22,
    lineHeight: 32,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 20,
  },
  actionsContainer: {
    gap: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    gap: 10,
  },
  verdadBtn: {
    backgroundColor: '#34D399',
  },
  shotBtn: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  btnEmoji: {
    fontSize: 18,
  },
  verdadBtnText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  shotBtnText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
});
