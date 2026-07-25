import React, { useEffect, useRef } from 'react';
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
import { RootStackParamList } from '../types/navigation';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48 - 16) / 2;

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

interface GameModule {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  accent: string;
  available: boolean;
  onPress?: () => void;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(30)).current;

  const cardAnims = useRef(
    Array.from({ length: 6 }, () => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(40),
    }))
  ).current;

  useEffect(() => {
    // Title entrance
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(titleSlide, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    // Staggered card entrance
    const cardAnimations = cardAnims.map((anim, i) =>
      Animated.parallel([
        Animated.timing(anim.opacity, {
          toValue: 1,
          duration: 400,
          delay: 200 + i * 100,
          useNativeDriver: true,
        }),
        Animated.timing(anim.translateY, {
          toValue: 0,
          duration: 400,
          delay: 200 + i * 100,
          useNativeDriver: true,
        }),
      ])
    );
    Animated.stagger(60, cardAnimations).start();
  }, []);

  const modules: GameModule[] = [
    {
      id: 'ruleta',
      emoji: '🎡',
      title: 'Ruleta de Retos',
      subtitle: 'Gira y bebe',
      accent: '#34D399',
      available: true,
      onPress: () => navigation.navigate('GameSetup', { gameId: 'ruleta' }),
    },
    {
      id: 'verdad_reto',
      emoji: '🍺',
      title: 'Verdad o Shot',
      subtitle: 'Confiesa o bebe',
      accent: '#F472B6',
      available: true,
      onPress: () => navigation.navigate('GameSetup', { gameId: 'verdad_shot' }),
    },
    {
      id: 'yo_nunca',
      emoji: '🥃',
      title: 'Yo Nunca...',
      subtitle: 'El clásico',
      accent: '#60A5FA',
      available: true,
      onPress: () => navigation.navigate('GameSetup', { gameId: 'yo_nunca' }),
    },
    {
      id: 'que_prefieres',
      emoji: '⚖️',
      title: '¿Qué Prefieres?',
      subtitle: 'Elige tu veneno',
      accent: '#FBBF24',
      available: true,
      onPress: () => navigation.navigate('GameSetup', { gameId: 'que_prefieres' }),
    },
    {
      id: 'tragos',
      emoji: '🎴',
      title: 'Pirámide de Tragos',
      subtitle: 'Sube y baja',
      accent: '#A78BFA',
      available: false,
    },
    {
      id: 'dados',
      emoji: '🎲',
      title: 'Dados Borrachos',
      subtitle: 'Tira y sufre',
      accent: '#2DD4BF',
      available: false,
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY: titleSlide }] },
          ]}
        >
          <Text style={styles.appName}>fiesta</Text>
          <Text style={styles.appNameAccent}>shots</Text>
          <Text style={styles.tagline}>elige un juego para empezar</Text>
        </Animated.View>

        {/* Grid */}
        <View style={styles.grid}>
          {modules.map((mod, index) => (
            <Animated.View
              key={mod.id}
              style={[
                styles.cardWrapper,
                {
                  opacity: cardAnims[index].opacity,
                  transform: [{ translateY: cardAnims[index].translateY }],
                },
              ]}
            >
              <TouchableOpacity
                activeOpacity={mod.available ? 0.7 : 1}
                onPress={mod.available ? mod.onPress : undefined}
                style={styles.cardTouchable}
              >
                <View
                  style={[
                    styles.card,
                    !mod.available && styles.cardDisabled,
                  ]}
                >
                  <Text style={styles.cardEmoji}>{mod.emoji}</Text>
                  <Text
                    style={[
                      styles.cardTitle,
                      !mod.available && styles.textMuted,
                    ]}
                  >
                    {mod.title}
                  </Text>
                  <Text
                    style={[
                      styles.cardSubtitle,
                      !mod.available && styles.textMutedLight,
                    ]}
                  >
                    {mod.subtitle}
                  </Text>

                  {mod.available ? (
                    <View style={[styles.statusDot, { backgroundColor: mod.accent }]} />
                  ) : (
                    <Text style={styles.comingSoon}>próximamente</Text>
                  )}
                </View>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Ver retos */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity
            style={styles.retosLink}
            onPress={() => navigation.navigate('Retos')}
            activeOpacity={0.6}
          >
            <Text style={styles.retosLinkText}>ver todos los retos →</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.footer}>bebe con responsabilidad</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  appName: {
    fontSize: 44,
    fontWeight: '200',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: 6,
    textTransform: 'lowercase',
  },
  appNameAccent: {
    fontSize: 44,
    fontWeight: '800',
    color: '#34D399',
    letterSpacing: 6,
    textTransform: 'lowercase',
    marginTop: -8,
  },
  tagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.3)',
    marginTop: 12,
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 32,
  },
  cardWrapper: {
    width: CARD_WIDTH,
  },
  cardTouchable: {
    borderRadius: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    padding: 20,
    height: CARD_WIDTH * 1.15,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  cardDisabled: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderColor: 'rgba(255,255,255,0.03)',
  },
  cardEmoji: {
    fontSize: 32,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 20,
  },
  cardSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.35)',
    fontWeight: '400',
  },
  textMuted: {
    color: 'rgba(255,255,255,0.2)',
  },
  textMutedLight: {
    color: 'rgba(255,255,255,0.1)',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  comingSoon: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.15)',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  retosLink: {
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  retosLinkText: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  footer: {
    color: 'rgba(255,255,255,0.1)',
    fontSize: 11,
    letterSpacing: 2,
    textAlign: 'center',
    textTransform: 'lowercase',
  },
});
