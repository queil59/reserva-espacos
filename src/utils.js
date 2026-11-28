// Mensagens de erro do Firebase Authentication em português
export function mensagemErroAuth(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'E-mail inválido.';
    case 'auth/missing-password':
      return 'Informe a senha.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos.';
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado.';
    case 'auth/weak-password':
      return 'Senha fraca: use pelo menos 6 caracteres.';
    case 'auth/network-request-failed':
      return 'Sem conexão com a internet.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Tente novamente mais tarde.';
    default:
      return 'Não foi possível concluir. Tente novamente.';
  }
}

// "HH:MM" -> minutos desde 00:00 (ou null se inválido)
export function horaParaMinutos(h) {
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec((h || '').trim());
  if (!m) return null;
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

// Valida "DD/MM/AAAA"
export function dataValida(d) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((d || '').trim());
  if (!m) return false;
  const dia = parseInt(m[1], 10);
  const mes = parseInt(m[2], 10);
  const ano = parseInt(m[3], 10);
  const dt = new Date(ano, mes - 1, dia);
  return dt.getFullYear() === ano && dt.getMonth() === mes - 1 && dt.getDate() === dia;
}

// "DD/MM/AAAA" -> "AAAA-MM-DD" (ordenável)
export function dataParaChave(d) {
  const [dia, mes, ano] = d.trim().split('/');
  return `${ano}-${mes}-${dia}`;
}

export function chaveParaData(k) {
  const [ano, mes, dia] = k.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Dois intervalos se sobrepõem quando um começa antes de o outro terminar
export function haConflito(iniA, fimA, iniB, fimB) {
  return iniA < fimB && iniB < fimA;
}
