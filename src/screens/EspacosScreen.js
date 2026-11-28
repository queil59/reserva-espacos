import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { colors, s } from '../theme';

const ESPACOS_PADRAO = [
  { nome: 'Auditório', tipo: 'Auditório', capacidade: 150 },
  { nome: 'Quadra poliesportiva', tipo: 'Quadra', capacidade: 60 },
  { nome: 'Laboratório de Informática 1', tipo: 'Laboratório', capacidade: 30 },
  { nome: 'Laboratório de Informática 2', tipo: 'Laboratório', capacidade: 30 },
  { nome: 'Sala de reuniões', tipo: 'Sala', capacidade: 12 },
];

export default function EspacosScreen({ navigation }) {
  const [espacos, setEspacos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={() => signOut(auth)}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Sair</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // Listagem em tempo real da coleção "espacos"
  useEffect(() => {
    const q = query(collection(db, 'espacos'), orderBy('nome'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setEspacos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCarregando(false);
      },
      () => {
        setCarregando(false);
        Alert.alert('Erro', 'Não foi possível carregar os espaços.');
      }
    );
    return unsub;
  }, []);

  async function cadastrarPadrao() {
    try {
      for (const e of ESPACOS_PADRAO) {
        await addDoc(collection(db, 'espacos'), { ...e, criadoPor: auth.currentUser.uid, criadoEm: serverTimestamp() });
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível cadastrar os espaços padrão.');
    }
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
      <Text style={s.subtitulo}>Olá, {auth.currentUser?.displayName || auth.currentUser?.email}. Escolha um espaço para reservar.</Text>

      <FlatList
        data={espacos}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View>
            <Text style={s.vazio}>Nenhum espaço cadastrado ainda.</Text>
            <TouchableOpacity style={s.botaoSec} onPress={cadastrarPadrao}>
              <Text style={s.botaoSecTexto}>Cadastrar espaços padrão</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          <View style={s.card}>
            <Text style={s.cardTitulo}>{item.nome}</Text>
            <Text style={s.cardTexto}>
              {item.tipo} · capacidade {item.capacidade}
            </Text>
            <TouchableOpacity style={[s.botao, { marginTop: 10, paddingVertical: 10 }]} onPress={() => navigation.navigate('FormReserva', { espaco: item })}>
              <Text style={s.botaoTexto}>Reservar</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity style={s.botaoSec} onPress={() => navigation.navigate('MinhasReservas')}>
        <Text style={s.botaoSecTexto}>Minhas reservas</Text>
      </TouchableOpacity>
      <TouchableOpacity style={s.botaoSec} onPress={() => navigation.navigate('FormEspaco')}>
        <Text style={s.botaoSecTexto}>Novo espaço</Text>
      </TouchableOpacity>
    </View>
  );
}
