import {
  deleteObject,
  getDownloadURL,
  getStorage,
  ref,
  uploadBytes,
  type FirebaseStorage,
} from 'firebase/storage'

import { getFirebaseApp } from './app'

let storageInstance: FirebaseStorage | null = null

export const storage = () => {
  if (!storageInstance) {
    storageInstance = getStorage(getFirebaseApp())
  }
  return storageInstance
}

export const uploadFile = async (path: string, file: File, metadata?: Record<string, unknown>) => {
  const storageRef = ref(storage(), path)
  await uploadBytes(storageRef, file, metadata)
  const url = await getDownloadURL(storageRef)
  return { url, path }
}

export const deleteFile = (path: string) => {
  const storageRef = ref(storage(), path)
  return deleteObject(storageRef)
}

