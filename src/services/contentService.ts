import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  type Unsubscribe,
} from 'firebase/firestore'

import { firestore } from '@/firebase'
import type { CatalogItem, Category, LandingSettings, Partner, Testimonial } from '@/types/content'

export type WithId<T> = T & { id: string }
type CreatePayload<T extends { id: string }> = Omit<T, 'id'>

const landingDocRef = () => doc(firestore(), 'publicContent/landing')

const collectionRef = (path: string) => collection(firestore(), path)

export const listenLandingSettings = (callback: (content: LandingSettings) => void): Unsubscribe =>
  onSnapshot(landingDocRef(), (snapshot) => {
    const data = snapshot.data() as LandingSettings | undefined
    if (data) {
      callback(data)
    }
  })

export const updateLandingSettings = (content: LandingSettings) => setDoc(landingDocRef(), content, { merge: true })

const orderedQuery = (path: string, orderField = 'createdAt') => query(collectionRef(path), orderBy(orderField, 'desc'))

export const listenCategories = (callback: (categories: WithId<Category>[]) => void): Unsubscribe =>
  onSnapshot(orderedQuery('collections/categories', 'name'), (snapshot) => {
    const items = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as CreatePayload<Category>),
    }))
    callback(items)
  })

export const createCategory = (category: CreatePayload<Category>) =>
  addDoc(collectionRef('collections/categories'), category)

export const updateCategory = (id: string, category: Partial<CreatePayload<Category>>) =>
  updateDoc(doc(firestore(), `collections/categories/${id}`), category)

export const deleteCategory = (id: string) => deleteDoc(doc(firestore(), `collections/categories/${id}`))

export const listenCatalog = (callback: (items: WithId<CatalogItem>[]) => void): Unsubscribe =>
  onSnapshot(orderedQuery('collections/catalog', 'title'), (snapshot) => {
    const items = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as CreatePayload<CatalogItem>),
    }))
    callback(items)
  })

export const createCatalogItem = (item: CreatePayload<CatalogItem>) => addDoc(collectionRef('collections/catalog'), item)

export const updateCatalogItem = (id: string, item: Partial<CreatePayload<CatalogItem>>) =>
  updateDoc(doc(firestore(), `collections/catalog/${id}`), item)

export const deleteCatalogItem = (id: string) => deleteDoc(doc(firestore(), `collections/catalog/${id}`))

export const listenTestimonials = (callback: (items: WithId<Testimonial>[]) => void): Unsubscribe =>
  onSnapshot(orderedQuery('collections/testimonials', 'customer'), (snapshot) => {
    const items = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as CreatePayload<Testimonial>),
    }))
    callback(items)
  })

export const createTestimonial = (testimonial: CreatePayload<Testimonial>) =>
  addDoc(collectionRef('collections/testimonials'), testimonial)

export const updateTestimonial = (id: string, testimonial: Partial<CreatePayload<Testimonial>>) =>
  updateDoc(doc(firestore(), `collections/testimonials/${id}`), testimonial)

export const deleteTestimonial = (id: string) => deleteDoc(doc(firestore(), `collections/testimonials/${id}`))

export const listenPartners = (callback: (items: WithId<Partner>[]) => void): Unsubscribe =>
  onSnapshot(orderedQuery('collections/partners', 'name'), (snapshot) => {
    const items = snapshot.docs.map((docSnapshot) => ({
      id: docSnapshot.id,
      ...(docSnapshot.data() as CreatePayload<Partner>),
    }))
    callback(items)
  })

export const createPartner = (partner: CreatePayload<Partner>) => addDoc(collectionRef('collections/partners'), partner)

export const updatePartner = (id: string, partner: Partial<CreatePayload<Partner>>) =>
  updateDoc(doc(firestore(), `collections/partners/${id}`), partner)

export const deletePartner = (id: string) => deleteDoc(doc(firestore(), `collections/partners/${id}`))
