import { initializeApp, applicationDefault, cert, ServiceAccount } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { env } from "./env.config.js";
import { getStorage } from "firebase-admin/storage";

const credential = env.GOOGLE_CLOUD_PRIVATE_KEY
  ? cert({
      projectId: env.GOOGLE_CLOUD_PROJECT_ID,
      privateKey: env.GOOGLE_CLOUD_PRIVATE_KEY.replace(/\\n/g, "\n"),
      clientEmail: env.GOOGLE_CLOUD_CLIENT_EMAIL,
    } satisfies ServiceAccount)
  : applicationDefault();

const app = initializeApp({
  credential,
  ...(env.STORAGE_BUCKET ? { storageBucket: env.STORAGE_BUCKET } : {}),
});

const db = getFirestore(app);
const storage = getStorage(app);

if (db && storage) {
  console.log("Firebase initialized successfully");
} else {
  throw new Error("Failed to initialise firebase");
}

export { db, storage };
