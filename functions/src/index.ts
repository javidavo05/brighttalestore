import * as admin from 'firebase-admin'
import * as functions from 'firebase-functions'

admin.initializeApp()

const db = admin.firestore()
const auth = admin.auth()
const bucket = admin.storage().bucket()

const ALLOWED_ADMIN_DOMAIN = 'brighttale.store'

export const setAdminRole = functions.https.onCall(async (data, context) => {
  if (!context.auth?.token?.admin) {
    throw new functions.https.HttpsError('permission-denied', 'Solo los administradores pueden asignar roles.')
  }

  const targetEmail: string | undefined = data?.email
  if (!targetEmail) {
    throw new functions.https.HttpsError('invalid-argument', 'Debes proporcionar el correo del usuario.')
  }

  const userRecord = await auth.getUserByEmail(targetEmail)
  await auth.setCustomUserClaims(userRecord.uid, { ...(userRecord.customClaims ?? {}), admin: true })

  await db.collection('adminLogs').add({
    type: 'role-assignment',
    target: targetEmail,
    actor: context.auth.uid,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
  })

  return { success: true }
})

export const onUserCreate = functions.auth.user().onCreate(async (user) => {
  if (!user.email) return
  const domain = user.email.split('@')[1]
  if (domain !== ALLOWED_ADMIN_DOMAIN) return

  const customClaims = user.customClaims ?? {}
  if (customClaims.admin) return

  await auth.setCustomUserClaims(user.uid, { ...customClaims, admin: true })
})

type FirestoreContent = {
  coverImagePath?: string
}

export const stampContentMetadata = functions.firestore
  .document('collections/{collectionId}/{docId}')
  .onWrite(async (change) => {
    if (!change.after.exists) return null

    const after = change.after.data() ?? {}
    const updates: Record<string, admin.firestore.FieldValue> = {
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }

    if (!after.createdAt) {
      updates.createdAt = admin.firestore.FieldValue.serverTimestamp()
    }

    return change.after.ref.update(updates)
  })

export const cleanupCatalogAssets = functions.firestore
  .document('collections/catalog/{docId}')
  .onDelete(async (snapshot) => {
    const data = snapshot.data() as FirestoreContent | undefined
    if (!data?.coverImagePath) return null

    try {
      await bucket.file(data.coverImagePath).delete()
    } catch (error) {
      functions.logger.warn('No se pudo eliminar el archivo de portada', error)
    }

    return null
  })
