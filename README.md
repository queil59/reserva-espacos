## Telas

<table>
  <tr>
    <td align="center"><b>Login</b><br><img src="prints/login.jpeg" width="220"></td>
    <td align="center"><b>Cadastro</b><br><img src="prints/cadastro.jpeg" width="220"></td>
    <td align="center"><b>Espaços</b><br><img src="prints/espacos.jpeg" width="220"></td>
  </tr>
  <tr>
    <td align="center"><b>Reserva</b><br><img src="prints/reserva.jpeg" width="220"></td>
    <td align="center"><b>Horário indisponível</b><br><img src="prints/indisponivel.jpeg" width="220"></td>
    <td align="center"><b>Minhas reservas</b><br><img src="prints/minhasreservas.jpeg" width="220"></td>
  </tr>
</table>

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