# Aprendizados - Ezequiel

## O que fiz
Configurei o projeto no Firebase (Authentication e Firestore), as variáveis de ambiente (`.env` e `.env.example`) e gerei o APK pelo EAS Build.

## O que aprendi
- Que as chaves do Firebase ficam em variáveis com prefixo `EXPO_PUBLIC_` e que o `.env` nunca deve ir para o GitHub.
- Como funciona o EAS Build: o perfil `preview` gera um APK, e o arquivo `.easignore` permite que o `.env` seja enviado ao build.
- Que um app que funciona no Expo Go precisa ser testado também no APK instalado em um celular real.

## Dificuldade
Fazer o celular conectar ao Expo: precisei usar o modo túnel (`--tunnel`) e entender a diferença entre erro de rede e erro de código.
