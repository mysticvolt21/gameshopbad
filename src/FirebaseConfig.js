import {initializeApp} from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyDzh0lP0rimDo_Vvt9upPtaeWBSPbFakSE",
  authDomain: "project-blog-af1e5.firebaseapp.com",
  databaseURL: "https://project-blog-af1e5-default-rtdb.firebaseio.com",
  projectId: "project-blog-af1e5",
  storageBucket: "project-blog-af1e5.firebasestorage.app",
  messagingSenderId: "770295398351",
  appId: "1:770295398351:web:8e171373e0459643dc5cba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)


