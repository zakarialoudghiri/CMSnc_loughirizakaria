import { db } from '../firebase';
import {
  collection, addDoc, getDocs, deleteDoc, updateDoc,
  doc, query, orderBy, serverTimestamp,
} from 'firebase/firestore';

const COL = 'analyses';

export async function saveAnalysis(item) {
  const title    = item.syntaxError ? 'SYNTAX ERROR' : (item.kb?.category || '');
  const question = item.text || '';
  const response = item.syntaxError
    ? 'Non reconnu dans la base NC.'
    : (item.kb?.actions || []).join(' | ');

  const docRef = await addDoc(collection(db, COL), {
    ...item,
    title,
    question,
    response,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getAnalyses() {
  const q = query(collection(db, COL), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ firestoreId: d.id, ...d.data() }))
    .filter(doc => doc.text !== undefined); // only load docs from our app schema
}

export async function deleteAnalysis(firestoreId) {
  await deleteDoc(doc(db, COL, firestoreId));
}

export async function updateAnalysis(firestoreId, fields) {
  await updateDoc(doc(db, COL, firestoreId), fields);
}
