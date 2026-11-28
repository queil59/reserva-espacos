import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { s } from '../theme';

export default function FormEspacoScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    setErro('');
    const cap = parseInt(capacidade, 10);
    if (!nome.trim() || !tipo.trim() || !cap || cap < 1) {
      setErro('Informe nome, tipo e uma capacidade válida.');
      return;
    }
    setSalvando(true);
    try {
      await addDoc(collection(db, 'espacos'), {
        nome: nome.trim(),
        tipo: tipo.trim(),
        capacidade: cap,
        criadoPor: auth.currentUser.uid,
        criadoEm: serverTimestamp(),
      });
      navigation.goBack();
    } catch (e) {
      setErro('Não foi possível salvar o espaço.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.label}>Nome do espaço</Text>
      <TextInput style={s.input} value={nome} onChangeText={setNome} placeholder="Ex.: Laboratório de Química" />

      <Text style={s.label}>Tipo</Text>
      <TextInput style={s.input} value={tipo} onChangeText={setTipo} placeholder="Sala, Quadra, Laboratório, Auditório..." />

      <Text style={s.label}>Capacidade (pessoas)</Text>
      <TextInput style={s.input} value={capacidade} onChangeText={setCapacidade} keyboardType="numeric" placeholder="30" />

      {!!erro && <Text style={s.erro}>{erro}</Text>}

      <TouchableOpacity style={s.botao} onPress={salvar} disabled={salvando}>
        {salvando ? <ActivityIndicator color="#fff" /> : <Text style={s.botaoTexto}>Salvar espaço</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
