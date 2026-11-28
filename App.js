import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase';

import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import EspacosScreen from './src/screens/EspacosScreen';
import FormEspacoScreen from './src/screens/FormEspacoScreen';
import MinhasReservasScreen from './src/screens/MinhasReservasScreen';
import FormReservaScreen from './src/screens/FormReservaScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

const headerStyle = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: '700' },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    // Mantém a sessão: o Firebase restaura o usuário salvo no AsyncStorage
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setCarregando(false);
    });
    return unsub;
  }, []);

  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={headerStyle}>
        {user ? (
          // Telas internas: só aparecem para usuário autenticado
          <>
            <Stack.Screen name="Espacos" component={EspacosScreen} options={{ title: 'Espaços' }} />
            <Stack.Screen name="FormEspaco" component={FormEspacoScreen} options={{ title: 'Novo espaço' }} />
            <Stack.Screen name="MinhasReservas" component={MinhasReservasScreen} options={{ title: 'Minhas reservas' }} />
            <Stack.Screen name="FormReserva" component={FormReservaScreen} options={{ title: 'Reserva' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Entrar' }} />
            <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Criar conta' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
