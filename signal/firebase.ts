
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, onValue, update, remove, push } from 'firebase/database';

// Firebase 설정
const firebaseConfig = {
  // 키를 저장소에 직접 적지 않습니다. Vercel 환경변수 VITE_FIREBASE_API_KEY 에 등록하세요.
  apiKey: (import.meta as any).env.VITE_FIREBASE_API_KEY || '',
  authDomain: "yja-signal.firebaseapp.com",
  databaseURL: "https://yja-signal-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "yja-signal",
  storageBucket: "yja-signal.firebasestorage.app",
  messagingSenderId: "569069457688",
  appId: "1:569069457688:web:46ffa3e2a28419079a0e6d"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, set, get, onValue, update, remove, push };
