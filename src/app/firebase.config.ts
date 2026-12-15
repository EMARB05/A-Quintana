import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAEeUDuC_T0lwbSo78DYsUs3N3LlZ8iO9M',
  authDomain: 'pizzeria-a-quintana.firebaseapp.com',
  projectId: 'pizzeria-a-quintana',
  storageBucket: 'pizzeria-a-quintana.firebasestorage.app',
  messagingSenderId: '588593369761',
  appId: '1:588593369761:web:cff1b9bf67c447526a56e0',
  measurementId: 'G-CCXFHGBWY8'
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);