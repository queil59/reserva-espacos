## Telas

| Login | Cadastro |
|---|---|
| ![Login](prints/login.jpeg) | ![Cadastro](prints/cadastro.jpeg) |

| Espaços | Reserva |
|---|---|
| ![Espaços](prints/espacos.jpeg) | ![Reserva](prints/reserva.jpeg) |

| Horário indisponível | Minhas reservas |
|---|---|
| ![Horário indisponível](prints/indisponivel.jpeg) | ![Minhas reservas](prints/minhasreservas.jpeg) |

O app tem 6 telas: login, cadastro, lista de espaços, formulário de reserva (criar e editar), minhas reservas e o aviso de horário indisponível.

## Como executar

Pré-requisitos: Node.js, Git, um celular com Expo Go (ou emulador Android) e um projeto no Firebase.

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/queil59/reserva-espacos.git
   cd reserva-espacos
   npm install
   ```

2. No [Firebase Console](https://console.firebase.google.com), crie um projeto, ative **Authentication → E-mail/senha** e crie o **Firestore** em modo de teste.

3. Copie o `.env.example` para `.env` e preencha com os dados do app web do Firebase:

   ```bash
   cp .env.example .env
   ```

4. Inicie o app (use `-c` sempre que mudar o `.env`) e escaneie o QR code com o Expo Go:

   ```bash
   npx expo start -c
   ```

   Se o celular não conectar na rede, use o modo túnel: `npx expo start -c --tunnel`.