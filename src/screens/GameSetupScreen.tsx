import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Switch,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Animated,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { CATEGORIAS } from '../data/retos';
import { NIVELES_VERDAD } from '../data/verdad';
import { NIVELES_YO_NUNCA } from '../data/yonunca';
import { NIVELES_QUE_PREFIERES } from '../data/queprefieres';
import { RootStackParamList } from '../types/navigation';

type GameSetupScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'GameSetup'>;
  route: RouteProp<RootStackParamList, 'GameSetup'>;
};

export default function GameSetupScreen({ navigation, route }: GameSetupScreenProps) {
  const gameId = route.params?.gameId || 'ruleta';
  const insets = useSafeAreaInsets();
  const {
    participantes,
    agregarParticipante,
    eliminarParticipante,
    categoriasActivas,
    toggleCategoria,
    getRetosActivos,
    nivelesVerdadActivos,
    toggleNivelVerdad,
    getVerdadesActivas,
    nivelesYoNuncaActivos,
    toggleNivelYoNunca,
    getYoNuncaActivas,
    nivelesQuePrefieresActivos,
    toggleNivelQuePrefieres,
    getQuePrefieresActivas,
  } = useApp();

  const [nuevoNombre, setNuevoNombre] = useState('');
  const [generoSeleccionado, setGeneroSeleccionado] = useState<'hombre' | 'mujer'>('hombre');

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleAgregar = () => {
    const nombre = nuevoNombre.trim();
    if (!nombre) return;
    if (participantes.length >= 24) {
      Alert.alert('Límite alcanzado', 'Puedes agregar un máximo de 24 participantes.');
      return;
    }
    agregarParticipante(nombre, generoSeleccionado);
    setNuevoNombre('');
  };

  const handleToggleCategoria = (catKey: string) => {
    if (catKey === 'hot' && !categoriasActivas.hot) {
      Alert.alert(
        'Categoría +18',
        'Esta categoría contiene retos picantes y está pensada para juegos con alcohol. ¿Confirmas que todos son mayores de edad?',
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Confirmar', onPress: () => toggleCategoria(catKey) },
        ]
      );
    } else {
      toggleCategoria(catKey);
    }
  };

  const handleIniciarJuego = () => {
    if (participantes.length < 2) {
      Alert.alert('Jugadores insuficientes', 'Agrega al menos 2 participantes.');
      return;
    }

    if (gameId === 'ruleta') {
      const algunRetoActivo = Object.values(categoriasActivas).some(val => val);
      if (!algunRetoActivo) {
        Alert.alert('Sin categorías', 'Activa al menos una categoría de retos.');
        return;
      }
      if (getRetosActivos().length === 0) {
        Alert.alert('Sin retos', 'No hay retos disponibles para las categorías activadas.');
        return;
      }
      navigation.navigate('Ruleta');
    } else if (gameId === 'verdad_shot') {
      const algunNivelActivo = Object.values(nivelesVerdadActivos).some(val => val);
      if (!algunNivelActivo) {
        Alert.alert('Sin niveles', 'Activa al menos un nivel de intensidad.');
        return;
      }
      if (getVerdadesActivas().length === 0) {
        Alert.alert('Sin preguntas', 'No hay preguntas disponibles para los niveles activados.');
        return;
      }
      navigation.navigate('VerdadOShot');
    } else if (gameId === 'yo_nunca') {
      const algunNivelActivo = Object.values(nivelesYoNuncaActivos).some(val => val);
      if (!algunNivelActivo) {
        Alert.alert('Sin niveles', 'Activa al menos un nivel de intensidad.');
        return;
      }
      if (getYoNuncaActivas().length === 0) {
        Alert.alert('Sin frases', 'No hay frases disponibles para los niveles activados.');
        return;
      }
      navigation.navigate('YoNunca');
    } else {
      // que_prefieres
      const algunNivelActivo = Object.values(nivelesQuePrefieresActivos).some(val => val);
      if (!algunNivelActivo) {
        Alert.alert('Sin niveles', 'Activa al menos un nivel de intensidad.');
        return;
      }
      if (getQuePrefieresActivas().length === 0) {
        Alert.alert('Sin dilemas', 'No hay dilemas disponibles para los niveles activados.');
        return;
      }
      navigation.navigate('QuePrefieres');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>configurar</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Jugadores */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              jugadores <Text style={styles.sectionCount}>{participantes.length}/24</Text>
            </Text>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="nombre..."
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  value={nuevoNombre}
                  onChangeText={setNuevoNombre}
                  maxLength={15}
                />
              </View>

              <View style={styles.genderRow}>
                <TouchableOpacity
                  style={[
                    styles.genderBtn,
                    generoSeleccionado === 'hombre' && styles.genderBtnActive,
                  ]}
                  onPress={() => setGeneroSeleccionado('hombre')}
                >
                  <Text style={[
                    styles.genderBtnText,
                    generoSeleccionado === 'hombre' && styles.genderBtnTextActive,
                  ]}>él</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.genderBtn,
                    generoSeleccionado === 'mujer' && styles.genderBtnActiveFem,
                  ]}
                  onPress={() => setGeneroSeleccionado('mujer')}
                >
                  <Text style={[
                    styles.genderBtnText,
                    generoSeleccionado === 'mujer' && styles.genderBtnTextActive,
                  ]}>ella</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.addButton, !nuevoNombre.trim() && styles.addButtonDisabled]}
                onPress={handleAgregar}
                disabled={!nuevoNombre.trim()}
                activeOpacity={0.7}
              >
                <Text style={styles.addButtonText}>agregar</Text>
              </TouchableOpacity>
            </KeyboardAvoidingView>

            {participantes.length === 0 ? (
              <Text style={styles.emptyText}>agrega jugadores para empezar</Text>
            ) : (
              <View style={styles.chipList}>
                {participantes.map(p => (
                  <View key={p.id} style={styles.chip}>
                    <View style={[styles.chipDot, { backgroundColor: p.color }]} />
                    <Text style={styles.chipName} numberOfLines={1}>{p.nombre}</Text>
                    <TouchableOpacity onPress={() => eliminarParticipante(p.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      <Text style={styles.chipDelete}>×</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Categorías o Niveles */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {gameId === 'ruleta' ? 'categorías' : 'intensidad'}
            </Text>
            <Text style={styles.sectionSubtitle}>
              {gameId === 'ruleta'
                ? 'elige los tipos de retos'
                : gameId === 'verdad_shot'
                ? 'elige el nivel de las preguntas'
                : gameId === 'yo_nunca'
                ? 'elige el nivel de las frases'
                : 'elige el nivel de los dilemas'}
            </Text>

            <View style={styles.categoriasList}>
              {gameId === 'ruleta' &&
                Object.keys(CATEGORIAS).map(key => {
                  const cat = CATEGORIAS[key as keyof typeof CATEGORIAS];
                  const activo = categoriasActivas[key];
                  return (
                    <View key={key} style={styles.categoriaItem}>
                      <View style={styles.categoriaInfo}>
                        <View style={[styles.categoriaDot, { backgroundColor: cat.color }]} />
                        <Text style={[styles.categoriaLabel, activo && { color: 'rgba(255,255,255,0.9)' }]}>
                          {cat.label}
                        </Text>
                      </View>
                      <Switch
                        value={activo}
                        onValueChange={() => handleToggleCategoria(key)}
                        trackColor={{ false: 'rgba(255,255,255,0.06)', true: '#34D399' + '66' }}
                        thumbColor={activo ? '#34D399' : 'rgba(255,255,255,0.3)'}
                      />
                    </View>
                  );
                })}

              {gameId === 'verdad_shot' &&
                Object.keys(NIVELES_VERDAD).map(key => {
                  const nivel = NIVELES_VERDAD[key as keyof typeof NIVELES_VERDAD];
                  const activo = nivelesVerdadActivos[key];
                  return (
                    <View key={key} style={styles.categoriaItem}>
                      <View style={styles.categoriaInfo}>
                        <View style={[styles.categoriaDot, { backgroundColor: nivel.color }]} />
                        <Text style={[styles.categoriaLabel, activo && { color: 'rgba(255,255,255,0.9)' }]}>
                          {nivel.label}
                        </Text>
                      </View>
                      <Switch
                        value={activo}
                        onValueChange={() => toggleNivelVerdad(key)}
                        trackColor={{ false: 'rgba(255,255,255,0.06)', true: '#F472B6' + '66' }}
                        thumbColor={activo ? '#F472B6' : 'rgba(255,255,255,0.3)'}
                      />
                    </View>
                  );
                })}

              {gameId === 'yo_nunca' &&
                Object.keys(NIVELES_YO_NUNCA).map(key => {
                  const nivel = NIVELES_YO_NUNCA[key as keyof typeof NIVELES_YO_NUNCA];
                  const activo = nivelesYoNuncaActivos[key];
                  return (
                    <View key={key} style={styles.categoriaItem}>
                      <View style={styles.categoriaInfo}>
                        <View style={[styles.categoriaDot, { backgroundColor: nivel.color }]} />
                        <View>
                          <Text style={[styles.categoriaLabel, activo && { color: 'rgba(255,255,255,0.9)' }]}>
                            {nivel.label}
                          </Text>
                          <Text style={styles.categoriaDescripcion}>{nivel.descripcion}</Text>
                        </View>
                      </View>
                      <Switch
                        value={activo}
                        onValueChange={() => toggleNivelYoNunca(key)}
                        trackColor={{ false: 'rgba(255,255,255,0.06)', true: '#60A5FA' + '66' }}
                        thumbColor={activo ? '#60A5FA' : 'rgba(255,255,255,0.3)'}
                      />
                    </View>
                  );
                })}

              {gameId === 'que_prefieres' &&
                Object.keys(NIVELES_QUE_PREFIERES).map(key => {
                  const nivel = NIVELES_QUE_PREFIERES[key as keyof typeof NIVELES_QUE_PREFIERES];
                  const activo = nivelesQuePrefieresActivos[key];
                  return (
                    <View key={key} style={styles.categoriaItem}>
                      <View style={styles.categoriaInfo}>
                        <View style={[styles.categoriaDot, { backgroundColor: nivel.color }]} />
                        <View>
                          <Text style={[styles.categoriaLabel, activo && { color: 'rgba(255,255,255,0.9)' }]}>
                            {nivel.label}
                          </Text>
                          <Text style={styles.categoriaDescripcion}>{nivel.descripcion}</Text>
                        </View>
                      </View>
                      <Switch
                        value={activo}
                        onValueChange={() => toggleNivelQuePrefieres(key)}
                        trackColor={{ false: 'rgba(255,255,255,0.06)', true: '#FBBF24' + '66' }}
                        thumbColor={activo ? '#FBBF24' : 'rgba(255,255,255,0.3)'}
                      />
                    </View>
                  );
                })}
            </View>
          </View>

          {/* Botón Jugar */}
          <TouchableOpacity
            style={styles.playButton}
            onPress={handleIniciarJuego}
            activeOpacity={0.8}
          >
            <Text style={styles.playButtonText}>empezar</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'lowercase',
    marginBottom: 4,
  },
  sectionCount: {
    color: 'rgba(255,255,255,0.25)',
    fontWeight: '400',
  },
  sectionSubtitle: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 13,
    marginBottom: 20,
    textTransform: 'lowercase',
  },
  inputRow: {
    marginBottom: 12,
    marginTop: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 12,
    color: 'white',
    fontSize: 16,
    fontWeight: '400',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  genderBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  genderBtnActive: {
    borderColor: '#34D399',
    backgroundColor: 'rgba(52, 211, 153, 0.08)',
  },
  genderBtnActiveFem: {
    borderColor: '#F472B6',
    backgroundColor: 'rgba(244, 114, 182, 0.08)',
  },
  genderBtnText: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: 14,
    fontWeight: '500',
    textTransform: 'lowercase',
  },
  genderBtnTextActive: {
    color: 'rgba(255,255,255,0.9)',
  },
  addButton: {
    backgroundColor: '#34D399',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  addButtonDisabled: {
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
  },
  addButtonText: {
    color: '#0A0A0F',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'lowercase',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.15)',
    textAlign: 'center',
    paddingVertical: 16,
    fontSize: 13,
    textTransform: 'lowercase',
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
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '500',
  },
  chipDelete: {
    color: 'rgba(255,255,255,0.25)',
    fontSize: 16,
    fontWeight: '300',
  },
  categoriasList: {
    gap: 4,
  },
  categoriaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.03)',
  },
  categoriaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  categoriaDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  categoriaLabel: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: 15,
    fontWeight: '500',
  },
  categoriaDescripcion: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 11,
    marginTop: 2,
    textTransform: 'lowercase',
  },
  playButton: {
    backgroundColor: '#34D399',
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  playButtonText: {
    color: '#0A0A0F',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'lowercase',
  },
});
