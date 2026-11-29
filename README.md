# Reserva de Espaços

Aplicativo mobile para reservar os espaços da escola (salas, quadra, laboratórios e auditório), com bloqueio automático de horários já ocupados.

Trabalho final da disciplina **Desenvolvimento de Aplicativos Móveis** · IFSertãoPE Campus Ouricuri · Prof. Antonio Marcio.

## Tema

Reserva de espaços da escola. O problema: sem um controle central, dois professores ou turmas acabam marcando o mesmo espaço no mesmo horário. O app mostra os espaços, permite reservar e impede reservas que se sobreponham.

## Integrantes

- Ezequiel Alves Mendes
- Julio Ruan Fernandes dos Santos
- Lawanne Mychelle Monteiro Sa 
- Nathanael Alcantara de Lima Andrade
- Paulo Henrique da Silva
- Ray junior Amorim Silva 

> Substitua pelos nomes da equipe.

## Funcionalidades

- Cadastro, login e logout com **Firebase Authentication** (e-mail e senha)
- Sessão mantida ao reabrir o app (AsyncStorage)
- Telas internas protegidas: só aparecem para usuário autenticado
- Listagem de espaços em tempo real (Cloud Firestore)
- Cadastro de novos espaços
- **CRUD completo de reservas**: criar, listar, editar e excluir
- Bloqueio de horário já ocupado no mesmo espaço e dia
- Cada usuário vê e altera apenas as reservas que criou (campo `uid`)
- Mensagens de erro e indicadores de carregamento

## Coleções do Firestore

**espacos**

| Campo | Tipo | Descrição |
|---|---|---|
| nome | string | Nome do espaço |
| tipo | string | Sala, Quadra, Laboratório, Auditório... |
| capacidade | number | Número de pessoas |
| criadoPor | string | uid de quem cadastrou |
| criadoEm | timestamp | Data de criação |

**reservas**

| Campo | Tipo | Descrição |
|---|---|---|
| espacoId | string | Id do documento em `espacos` |
| espacoNome | string | Nome do espaço (cópia para exibição) |
| uid | string | uid do dono da reserva |
| usuarioNome | string | Nome ou e-mail do dono |
| data | string | Data no formato `AAAA-MM-DD` |
| inicio | string | Horário de início `HH:MM` |
| fim | string | Horário de término `HH:MM` |
| finalidade | string | Motivo da reserva (opcional) |
| criadoEm | timestamp | Data de criação |

## Telas

1. Login
2. Cadastro
3. Espaços (listagem principal)
4. Novo espaço
5. Minhas reservas
6. Formulário de reserva (criar/editar)

> Adicione aqui os prints das telas (pasta `prints/`).

## Como executar

Pré-requisitos: Node.js, um celular com Expo Go (ou emulador Android) e um projeto no Firebase.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone <url-do-repositorio>
   cd reservaEspacos
   npm install
   ```

2. No [Firebase Console](https://console.firebase.google.com), crie um projeto, ative **Authentication → E-mail/senha** e crie o **Firestore** em modo de teste.

3. Copie o `.env.example` para `.env` e preencha com os dados do app web do Firebase:

   ```bash
   cp .env.example .env
   ```

4. Inicie o app (use `-c` sempre que mudar o `.env`):

   ```bash
   npx expo start -c
   ```

## Gerar o APK

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build -p android --profile preview
```

O APK está disponível na seção **Releases** deste repositório (v1.0.0).

## Tecnologias

React Native, Expo (JavaScript), React Navigation, Firebase Authentication e Cloud Firestore.
