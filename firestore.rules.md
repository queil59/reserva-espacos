// Modo de teste (permitido pelo enunciado deste trabalho).
// Em produção, troque por regras restritivas, por exemplo:
//
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /espacos/{id} { allow read, write: if request.auth != null; }
//     match /reservas/{id} {
//       allow read, create: if request.auth != null;
//       allow update, delete: if request.auth != null && resource.data.uid == request.auth.uid;
//     }
//   }
// }
