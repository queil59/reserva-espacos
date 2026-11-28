import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { addDoc, collection, doc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { s } from '../theme';
import { chaveParaData, dataParaChave, dataValida, haConflito, horaParaMinutos } from '../utils';

// Recebe { espaco } para criar ou { reserva } para editar
export default function FormReservaScreen({ route, navigation }) {
  const reservaEdit = route.params?.reserva;
  const espaco = route.params?.espaco;
  const editando = !!reservaEdit;

  const espacoId = editando ? reservaEdit.espacoId : espaco.id;
  const espacoNome = editando ? reservaEdit.espacoNome : espaco.nome;

  const [data, setData] = useState(editando ? chaveParaData(reservaEdit.data) : '');
  const [inicio, setInicio] = useState(editando ? reservaEdit.inicio : '');
  const [fim, setFim] = useState(editando ? reservaEdit.fim : '');
  const [finalidade, setFinalidade] = useState(editando ? reservaEdit.finalidade || '' : '');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function salvar() {
    setErro('');
    if (!dataValida(data)) {
      setErro('Data inválida. Use o formato DD/MM/AAAA.');
      return;
    }
    const ini = horaParaMinutos(inicio);
    const fi = horaParaMinutos(fim);
    if (ini === null || fi === null) {
      setErro('Horário inválido. Use o formato HH:MM (ex.: 14:30).');
      return;
    }
    if (fi <= ini) {
      setErro('O horário de término deve ser depois do início.');
      return;
    }

    setSalvando(true);
    try {
      const chave = dataParaChave(data);

      // Bloqueio de horário já ocupado: busca reservas do mesmo espaço e dia
      const q = query(collection(db, 'reservas'), where('espacoId', '==', espacoId), where('data', '==', chave));
      const snap = await getDocs(q);
      const ocupado = snap.docs.find((d) => {
        if (editando && d.id === reservaEdit.id) return false;
        const r = d.data();
        return haConflito(ini, fi, horaParaMinutos(r.inicio), horaParaMinutos(r.fim));
      });
      if (ocupado) {
        const r = ocupado.data();
        setErro(`Horário indisponível: já existe reserva de ${r.inicio} às ${r.fim} nesse dia.`);
        setSalvando(false);
        return;
      }

      const dados = {
        espacoId,
        espacoNome,
        data: chave,
        inicio: inicio.trim().padStart(5, '0'),
        fim: fim.trim().padStart(5, '0'),
        finalidade: finalidade.trim(),
      };

      if (editando) {
        await updateDoc(doc(db, 'reservas', reservaEdit.id), dados);
      } else {
        await addDoc(collection(db, 'reservas'), {
          ...dados,
          uid: auth.currentUser.uid,
          usuarioNome: auth.currentUser.displayName || auth.currentUser.email,
          criadoEm: serverTimestamp(),
        });
      }
      navigation.goBack();
    } catch (e) {
      setErro('Não foi possível salvar a reserva. Verifique sua conexão.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.titulo}>{espacoNome}</Text>
      <Text style={s.subtitulo}>{editando ? 'Editar reserva' : 'Nova reserva'}</Text>

      <Text style={s.label}>Data (DD/MM/AAAA)</Text>
      <TextInput style={s.input} value={data} onChangeText={setData} keyboardType="numbers-and-punctuation" placeholder="05/12/2026" />

      <Text style={s.label}>Início (HH:MM)</Text>
      <TextInput style={s.input} value={inicio} onChangeText={setInicio} keyboardType="numbers-and-punctuation" placeholder="14:00" />

      <Text style={s.label}>Término (HH:MM)</Text>
      <TextInput style={s.input} value={fim} onChangeText={setFim} keyboardType="numbers-and-punctuation" placeholder="16:00" />

      <Text style={s.label}>Finalidade (opcional)</Text>
      <TextInput style={s.input} value={finalidade} onChangeText={setFinalidade} placeholder="Ex.: Aula de Programação" />

      {!!erro && <Text style={s.erro}>{erro}</Text>}

      <TouchableOpacity style={s.botao} onPress={salvar} disabled={salvando}>
        {salvando ? <ActivityIndicator color="#fff" /> : <Text style={s.botaoTexto}>{editando ? 'Salvar alterações' : 'Confirmar reserva'}</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}
