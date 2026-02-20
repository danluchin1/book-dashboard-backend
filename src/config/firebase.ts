import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import dotenv from 'dotenv';

dotenv.config();

const serviceAccountpath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

if(!serviceAccountpath) {
    throw new Error("Missing GOOGLE_APPLICATION_CREDENTIALS in .env file");
}

const firebaseApp = initializeApp({
    credential: cert(serviceAccountpath)
});

export const auth = getAuth(firebaseApp);