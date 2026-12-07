# Aprendizados - Julio

## O que fiz
Estudei e testei a parte de autenticação do app: cadastro, login, logout e manutenção da sessão com Firebase Authentication.

## O que aprendi
- Como criar usuário com e-mail e senha (`createUserWithEmailAndPassword`) e entrar (`signInWithEmailAndPassword`).
- Como o app descobre se há usuário logado (`onAuthStateChanged`) e mostra as telas internas só para quem está autenticado.
- Que a sessão fica salva no `AsyncStorage`, por isso o usuário continua logado ao reabrir o app.

## Dificuldade
Entender as mensagens de erro do Firebase (como senha fraca ou e-mail já cadastrado) e traduzi-las para mensagens claras ao usuário.
