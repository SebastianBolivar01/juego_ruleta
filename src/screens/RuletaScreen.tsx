import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Animated,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Wheel, { WheelRef } from '../components/Wheel';
import { useApp, Participante } from '../context/AppContext';
import { RootStackParamList } from '../types/navigation';

const { width } = Dimensions.get('window');

type RuletaScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Ruleta'>;
};

const spinSource = require('../../assets/sounds/spin.wav');
const winSource = require('../../assets/sounds/win.wav');

export default function RuletaScreen({ navigation }: RuletaScreenProps) {
  const insets = useSafeAreaInsets();
  const { participantes, getRetoAleatorio } = useApp();
  const [isSpinning, setIsSpinning] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [ganador, setGanador] = useState<Participante | null>(null);
  const [reto, setReto] = useState<string>('');

  const spinPlayer = useAudioPlayer(spinSource);
  const winPlayer = useAudioPlayer(winSource);

  const stopTicksRef = useRef<(() => void) | null>(null);
  const wheelRef = useRef<WheelRef>(null);

  // Modal animations
  const modalOpacity = useRef(new Animated.Value(0)).current;
  const modalSlide = useRef(new Animated.Value(60)).current;

  const startSpinSoundEffect = useCallback(() => {
    if (stopTicksRef.current) stopTicksRef.current();

    let delay = 60;
    let active = true;

    const tick = () => {
      if (!active) return;
      try {
        spinPlayer.seekTo(0);
        spinPlayer.play();
      } catch (_) {}

      delay = delay * 1.08;
      if (delay < 750) {
        setTimeout(tick, delay);
      }
    };

    tick();
    stopTicksRef.current = () => { active = false; };
  }, [spinPlayer]);

  const playWinSound = useCallback(() => {
    try {
      winPlayer.seekTo(0);
      winPlayer.play();
    } catch (_) {}
  }, [winPlayer]);

  const handleFinish = useCallback(
    (p: Participante) => {
      if (stopTicksRef.current) stopTicksRef.current();
      playWinSound();

      const retoSeleccionado = getRetoAleatorio(p);
      setGanador(p);
      setReto(retoSeleccionado?.texto ?? 'Sin retos disponibles.');
      setModalVisible(true);

      // Slide-up + fade entrance
      modalOpacity.setValue(0);
      modalSlide.setValue(60);
      Animated.parallel([
        Animated.timing(modalOpacity, {
          toValue: 1,
          duration: 350,
          useNativeDriver: true,
        }),
        Animated.timing(modalSlide, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    },
    [getRetoAleatorio]
  );

  const cerrarModal = () => {
    Animated.parallel([
      Animated.timing(modalOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(modalSlide, {
        toValue: 40,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setModalVisible(false);
    });
  };

  const handleSpinPress = () => {
    if (isSpinning || participantes.length < 2) return;
    startSpinSoundEffect();
    wheelRef.current?.spin();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>ruleta</Text>
        <Text style={styles.playerCount}>{participantes.length}</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Wheel */}
        <View style={styles.wheelContainer}>
          <Wheel
            ref={wheelRef}
            participantes={participantes}
            onFinish={handleFinish}
            isSpinning={isSpinning}
            setIsSpinning={setIsSpinning}
          />
        </View>

        {/* Spin Button */}
        <TouchableOpacity
          style={[styles.spinButton, isSpinning && styles.spinButtonDisabled]}
          onPress={handleSpinPress}
          disabled={isSpinning || participantes.length < 2}
          activeOpacity={0.8}
        >
          <Text style={[styles.spinButtonText, isSpinning && styles.spinButtonTextDisabled]}>
            {isSpinning
              ? 'girando...'
              : participantes.length < 2
              ? 'agrega jugadores'
              : 'girar'}
          </Text>
        </TouchableOpacity>

        {/* Players */}
        <View style={styles.playersSection}>
          <Text style={styles.sectionLabel}>jugadores</Text>
          <View style={styles.chipList}>
            {participantes.map((p) => (
              <View key={p.id} style={styles.chip}>
                <View style={[styles.chipDot, { backgroundColor: p.color }]} />
                <Text style={styles.chipName} numberOfLines={1}>{p.nombre}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Modal */}
      <Modal transparent visible={modalVisible} animationType="none" onRequestClose={cerrarModal}>
        <View style={styles.modalOverlay}>
          <Animated.View
            style={[
              styles.modalContent,
              {
                opacity: modalOpacity,
                transform: [{ translateY: modalSlide }],
              },
            ]}
          >
            <Text style={styles.modalLabel}>seleccionado</Text>

            <Text style={[styles.modalName, { color: ganador?.color || '#fff' }]}>
              {ganador?.nombre}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.retoLabel}>tu reto</Text>
            <Text style={styles.retoText}>{reto}</Text>

            <TouchableOpacity style={styles.acceptButton} onPress={cerrarModal} activeOpacity={0.8}>
              <Text style={styles.acceptButtonText}>acepto el reto</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={cerrarModal} style={styles.skipBtn}>
              <Text style={styles.skipBtnText}>omitir</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </Modal>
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
  playerCount: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 14,
    fontWeight: '500',
    width: 40,
    textAlign: 'right',
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 24,
  },
  wheelContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  spinButton: {
    backgroundColor: '#34D399',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 28,
  },
  spinButtonDisabled: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  spinButtonText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'lowercase',
  },
  spinButtonTextDisabled: {
    color: 'rgba(255,255,255,0.2)',
  },
  playersSection: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.04)',
  },
  sectionLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    textTransform: 'lowercase',
    marginBottom: 12,
  },
  chipList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 8,
  },
  chipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  chipName: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 13,
    fontWeight: '500',
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  modalContent: {
    backgroundColor: '#111118',
    borderRadius: 20,
    padding: 32,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  modalLabel: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
    marginBottom: 8,
  },
  modalName: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 20,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginBottom: 20,
  },
  retoLabel: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'lowercase',
    marginBottom: 12,
  },
  retoText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 28,
  },
  acceptButton: {
    backgroundColor: '#34D399',
    borderRadius: 12,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  acceptButtonText: {
    color: '#0A0A0F',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  skipBtn: {
    paddingVertical: 10,
  },
  skipBtnText: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 13,
    textTransform: 'lowercase',
  },
});
