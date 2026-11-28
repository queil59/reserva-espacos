import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { collection, deleteDoc, doc, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { colors, s } from '../theme';
import { chaveParaData } from '../utils';

export default function MinhasReservasScreen({ navigation }) {
  const [reservas, setReservas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Cada usuário vê apenas as reservas que criou (uid == usuário logado)
  useEffect(() => {
    const q = query(collection(db, 'reservas'), where('uid', '==', auth.currentUser.uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        lista.sort((a, b) => (a.data + a.inicio).localeCompare(b.data + b.inicio));
        setReservas(lista);
        setCarregando(false);
      },
      () => {
        setCarregando(false);
        Alert.alert('Erro', 'Não foi possível carregar suas reservas.');
      }
    );
    return unsub;
  }, []);

  function confirmarExclusao(item) {
    Alert.alert('Excluir reserva', `Excluir a reserva de ${item.espacoNome}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteDoc(doc(db, 'reservas', item.id));
          } catch (e) {
            Alert.alert('Erro', 'Não foi possível excluir.');
          }
        },
      },
    ]);
  }

  if (carregando) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={s.container}>
      <FlatList
        data={reservas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={s.vazio}>Você ainda não tem reservas.</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.cardTitulo}>{item.espacoNome}</Text>
            <Text style={s.cardTexto}>
              {chaveParaData(item.data)} · {item.inicio} às {item.fim}
            </Text>
            {!!item.finalidade && <Text style={s.cardTexto}>{item.finalidade}</Text>}
            <View style={s.linha}>
              <TouchableOpacity style={[s.botaoSec, { flex: 1, marginTop: 0 }]} onPress={() => navigation.navigate('FormReserva', { reserva: item })}>
                <Text style={s.botaoSecTexto}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.botaoSec, { flex: 1, marginTop: 0, borderColor: colors.danger }]}
                onPress={() => confirmarExclusao(item)}
              >
                <Text style={[s.botaoSecTexto, { color: colors.danger }]}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
