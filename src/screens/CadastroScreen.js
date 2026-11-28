import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebase';
import { s } from '../theme';
import { mensagemErroAuth } from '../utils';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirma, setConfirma] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    setErro('');
    if (!nome.trim() || !email.trim() || !senha) {
      setErro('Preencha todos os campos.');
      return;
    }
    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirma) {
      setErro('As senhas não conferem.');
      return;
    }
    setCarregando(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), senha);
      await updateProfile(cred.user, { displayName: nome.trim() });
    } catch (e) {
      setErro(mensagemErroAuth(e.code));
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[s.container, { flexGrow: 1, justifyContent: 'center' }]}>
        <Text style={s.titulo}>Criar conta</Text>
        <Text style={s.subtitulo}>Cadastre-se para começar a reservar espaços.</Text>

        <Text style={s.label}>Nome</Text>
        <TextInput style={s.input} value={nome} onChangeText={setNome} placeholder="Seu nome" />

        <Text style={s.label}>E-mail</Text>
        <TextInput
          style={s.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="voce@exemplo.com"
        />

        <Text style={s.label}>Senha</Text>
        <TextInput style={s.input} value={senha} onChangeText={setSenha} secureTextEntry placeholder="Mínimo 6 caracteres" />

        <Text style={s.label}>Confirmar senha</Text>
        <TextInput style={s.input} value={confirma} onChangeText={setConfirma} secureTextEntry placeholder="Repita a senha" />

        {!!erro && <Text style={s.erro}>{erro}</Text>}

        <TouchableOpacity style={s.botao} onPress={cadastrar} disabled={carregando}>
          {carregando ? <ActivityIndicator color="#fff" /> : <Text style={s.botaoTexto}>Cadastrar</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.link}>Já tenho conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
