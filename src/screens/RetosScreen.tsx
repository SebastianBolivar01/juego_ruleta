import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Switch,
  Animated,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { CATEGORIAS } from '../data/retos';
import { RootStackParamList } from '../types/navigation';

type RetosScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Retos'>;
};

type CategoriaKey = keyof typeof CATEGORIAS;

const CATEGORIAS_LIST = Object.keys(CATEGORIAS) as CategoriaKey[];

export default function RetosScreen({ navigation }: RetosScreenProps) {
  const insets = useSafeAreaInsets();
  const { retos, toggleReto, getRetosActivos } = useApp();
  const [filtroCategoria, setFiltroCategoria] = useState<CategoriaKey | 'todos'>('todos');

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const retosFiltrados =
    filtroCategoria === 'todos'
      ? retos
      : retos.filter((r) => r.categoria === filtroCategoria);

  const retosActivos = getRetosActivos().length;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>retos</Text>
        <Text style={styles.countText}>{retosActivos}/{retos.length}</Text>
      </View>

      {/* Filtros - tabs minimalistas */}
      <Animated.View style={[styles.filtrosContainer, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={[
            styles.filtroTab,
            filtroCategoria === 'todos' && styles.filtroTabActivo,
          ]}
          onPress={() => setFiltroCategoria('todos')}
        >
          <Text
            style={[
              styles.filtroTabText,
              filtroCategoria === 'todos' && styles.filtroTabTextActivo,
            ]}
          >
            todos
          </Text>
        </TouchableOpacity>

        {CATEGORIAS_LIST.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.filtroTab,
              filtroCategoria === cat && styles.filtroTabActivo,
            ]}
            onPress={() => setFiltroCategoria(cat)}
          >
            <Text
              style={[
                styles.filtroTabText,
                filtroCategoria === cat && styles.filtroTabTextActivo,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* Lista */}
      <FlatList
        data={retosFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const cat = CATEGORIAS[item.categoria];
          return (
            <View style={[styles.retoCard, !item.activo && styles.retoCardInactivo]}>
              <View style={styles.retoInfo}>
                <View style={[styles.categoriaDot, { backgroundColor: cat.color }]} />
                <View style={styles.retoTextoContainer}>
                  <Text
                    style={[styles.retoTexto, !item.activo && styles.retoTextoInactivo]}
                  >
                    {item.texto}
                  </Text>
                </View>
              </View>
              <Switch
                value={item.activo}
                onValueChange={() => toggleReto(item.id)}
                trackColor={{ false: 'rgba(255,255,255,0.06)', true: '#34D399' + '66' }}
                thumbColor={item.activo ? '#34D399' : 'rgba(255,255,255,0.3)'}
              />
            </View>
          );
        }}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>no hay retos en esta categoría</Text>
        )}
      />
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
  countText: {
    color: 'rgba(255,255,255,0.2)',
    fontWeight: '500',
    fontSize: 13,
    width: 40,
    textAlign: 'right',
  },
  filtrosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 6,
    paddingBottom: 16,
  },
  filtroTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  filtroTabActivo: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  filtroTabText: {
    color: 'rgba(255,255,255,0.2)',
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'lowercase',
    letterSpacing: 0.5,
  },
  filtroTabTextActivo: {
    color: 'rgba(255,255,255,0.8)',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 6,
  },
  retoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 12,
    padding: 14,
    gap: 12,
  },
  retoCardInactivo: {
    opacity: 0.35,
  },
  retoInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  categoriaDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
  },
  retoTextoContainer: {
    flex: 1,
  },
  retoTexto: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
  retoTextoInactivo: {
    textDecorationLine: 'line-through',
    color: 'rgba(255,255,255,0.25)',
  },
  emptyText: {
    color: 'rgba(255,255,255,0.15)',
    textAlign: 'center',
    paddingVertical: 40,
    fontSize: 13,
    textTransform: 'lowercase',
  },
});
