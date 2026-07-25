import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from './src/context/AppContext';
import { RootStackParamList } from './src/types/navigation';
import HomeScreen from './src/screens/HomeScreen';
import GameSetupScreen from './src/screens/GameSetupScreen';
import RuletaScreen from './src/screens/RuletaScreen';
import RetosScreen from './src/screens/RetosScreen';
import VerdadOShotScreen from './src/screens/VerdadOShotScreen';
import YoNuncaScreen from './src/screens/YoNuncaScreen';
import QuePrefieresScreen from './src/screens/QuePrefieresScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName="Home"
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#0A0A0F' },
            }}
          >
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="GameSetup" component={GameSetupScreen} />
            <Stack.Screen name="Ruleta" component={RuletaScreen} />
            <Stack.Screen name="VerdadOShot" component={VerdadOShotScreen} />
            <Stack.Screen name="Retos" component={RetosScreen} />
            <Stack.Screen name="YoNunca" component={YoNuncaScreen} />
            <Stack.Screen name="QuePrefieres" component={QuePrefieresScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </SafeAreaProvider>
  );
}
