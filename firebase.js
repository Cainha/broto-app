import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Configuração do Firebase
// Você pega esses dados no Console do Firebase (Project Settings)
const firebaseConfig = {
  apiKey: "AIzaSyC4TGWAvw_Q2yHipI7rp8rM7vET-htD0rg",
  authDomain: "brotoapp-c89bd.firebaseapp.com",
  projectId: "brotoapp-c89bd",
  storageBucket: "brotoapp-c89bd.firebasestorage.app",
  messagingSenderId: "1073686456932",
  appId: "1:1073686456932:web:919a6a9c02f61160a00d71",
  measurementId: "G-QLK0FG2CRZ"
};

// Inicializa o App do Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Banco de Dados (Realtime Database)
const realtimeDb = getDatabase(app);

// Exporta para usar nas telas
export { realtimeDb };