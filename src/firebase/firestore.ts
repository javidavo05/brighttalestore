import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type CollectionReference,
  type DocumentData,
  type Firestore,
} from 'firebase/firestore'

import { getFirebaseApp } from './app'

let db: Firestore | null = null

export const firestore = () => {
  if (!db) {
    db = getFirestore(getFirebaseApp())
  }

  return db
}

export const col = <T = DocumentData>(path: string) => collection(firestore(), path) as CollectionReference<T>

export const docRef = <T = DocumentData>(path: string) => doc(firestore(), path).withConverter<T>({
  toFirestore: (data) => data as DocumentData,
  fromFirestore: (snapshot) => snapshot.data() as T,
})

export const getCollection = async <T>(path: string) => {
  const snapshot = await getDocs(col<T>(path))
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export const getDocument = async <T>(path: string) => {
  const snapshot = await getDoc(docRef<T>(path))
  if (!snapshot.exists()) return null
  return { id: snapshot.id, ...snapshot.data() }
}

export const createDocument = async <T>(path: string, data: T) => {
  const result = await addDoc(col<T>(path), { ...data, createdAt: serverTimestamp() })
  return result.id
}

export const updateDocument = async <T>(path: string, data: Partial<T>) => updateDoc(docRef(path), {
  ...data,
  updatedAt: serverTimestamp(),
})

export const deleteDocument = (path: string) => deleteDoc(docRef(path))

export const buildQuery = <T>(path: string, opts?: { where?: [string, unknown, unknown][]; order?: [string, 'asc' | 'desc'][]; take?: number }) => {
  const base = col<T>(path)
  const constraints: Parameters<typeof query>[1][] = []

  opts?.where?.forEach(([field, op, value]) => {
    constraints.push(where(field, op as never, value))
  })

  opts?.order?.forEach(([field, direction]) => {
    constraints.push(orderBy(field, direction))
  })

  if (opts?.take) {
    constraints.push(limit(opts.take))
  }

  return query(base, ...constraints)
}

export const toTimestamp = (date: Date | string | number) => {
  if (date instanceof Date) return Timestamp.fromDate(date)
  if (typeof date === 'number') return Timestamp.fromMillis(date)
  return Timestamp.fromDate(new Date(date))
}

