import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInAnonymously } from 'firebase/auth';
import { initializeFirestore, Firestore } from 'firebase/firestore';

// Helper to sanitize environment variables and ignore placeholders, empty strings or literal undefined/null
function getEnv(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  // Strip quotes if they were included literally
  const cleaned = trimmed.replace(/^["']|["']$/g, '').trim();
  if (
    !cleaned ||
    cleaned === 'undefined' ||
    cleaned === 'null' ||
    cleaned === 'placeholder' ||
    cleaned.startsWith('YOUR_') ||
    cleaned.startsWith('<YOUR_') ||
    cleaned.includes('actual_api_key')
  ) {
    return undefined;
  }
  return cleaned;
}

// Read all Firebase settings ONLY from VITE_FIREBASE_* environment variables (no hardcoded fallbacks)
export const firebaseClientConfig = {
  apiKey: getEnv(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: getEnv(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: getEnv(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: getEnv(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: getEnv(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: getEnv(import.meta.env.VITE_FIREBASE_APP_ID),
  measurementId: getEnv(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID),
  firestoreDatabaseId: getEnv(import.meta.env.VITE_FIREBASE_DATABASE_ID),
};

// Check for missing required variables
const requiredClientKeys: (keyof typeof firebaseClientConfig)[] = [
  'apiKey',
  'authDomain',
  'projectId',
  'appId',
];

export const missingFirebaseConfigKeys = requiredClientKeys.filter(
  (key) => !firebaseClientConfig[key]
);

export const isFirebaseConfigured = missingFirebaseConfigKeys.length === 0;

export const firebaseConfigError: string | null = null;

// Inform developer in console without emitting an error
if (!isFirebaseConfigured) {
  // Silent or info log only - do NOT trigger console.error
  if (typeof window !== 'undefined' && (window as any).__LUMEN_DEBUG__) {
    console.info('[Lumen AI] Running in Guest Scholar mode. Firebase is optional.');
  }
}

// Initialize Firebase App
let app: FirebaseApp;
const existingApps = getApps();
if (existingApps.length > 0) {
  app = existingApps[0];
} else {
  app = initializeApp(
    isFirebaseConfigured
      ? {
          apiKey: firebaseClientConfig.apiKey!,
          authDomain: firebaseClientConfig.authDomain!,
          projectId: firebaseClientConfig.projectId!,
          storageBucket: firebaseClientConfig.storageBucket,
          messagingSenderId: firebaseClientConfig.messagingSenderId,
          appId: firebaseClientConfig.appId!,
          measurementId: firebaseClientConfig.measurementId,
        }
      : {
          apiKey: 'AIzaSyA00000000000000000000000000000000',
          authDomain: 'localhost',
          projectId: 'lumen-guest-mode',
          appId: '1:100000000000:web:0000000000000000000000',
        }
  );
}

const customDatabaseId =
  firebaseClientConfig.firestoreDatabaseId &&
  firebaseClientConfig.firestoreDatabaseId !== '(default)'
    ? firebaseClientConfig.firestoreDatabaseId
    : undefined;

export const db: Firestore = initializeFirestore(
  app,
  {
    experimentalForceLongPolling: true,
  },
  customDatabaseId
);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

const GUEST_STORAGE_KEY = 'lumen_guest_session_id';

export function getLocalGuestId(): string {
  if (typeof window === 'undefined') return 'guest_default_session';
  try {
    let id = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!id) {
      id = 'guest_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
      localStorage.setItem(GUEST_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return 'guest_' + Date.now();
  }
}

export function createMockGuestUser(uid = getLocalGuestId()): any {
  return {
    uid,
    displayName: 'Guest Scholar',
    email: null,
    isAnonymous: true,
    photoURL: null,
    getIdToken: async () => uid,
  };
}

export const signIn = async () => {
  if (!isFirebaseConfigured) {
    throw new Error('Google Sign-in requires Firebase credentials. Please configure VITE_FIREBASE_API_KEY in .env to enable cloud synchronization.');
  }
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Authentication error:', error);
    throw error;
  }
};

export const signInAnon = async () => {
  if (!isFirebaseConfigured) {
    return createMockGuestUser();
  }
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error) {
    console.warn('Anonymous authentication error, falling back to local guest session:', error);
    return createMockGuestUser();
  }
};

/**
 * Recursively strips undefined values from an object or array before writing to Firebase Firestore.
 * Firestore throws a runtime error if any property in an object or array has an undefined value.
 * Preserves Firestore FieldValues (such as serverTimestamp()), Dates, and primitives.
 */
export function sanitizeFirestoreData<T>(data: T): T {
  if (data === undefined) {
    return null as any;
  }
  if (data === null || typeof data !== 'object') {
    return data;
  }
  if (data instanceof Date) {
    return data;
  }
  // Check for Firestore FieldValue / Sentinel transforms
  if (
    typeof (data as any).isEqual === 'function' ||
    (data as any)._methodName ||
    (data as any).constructor?.name === 'FieldValue' ||
    (data as any).constructor?.name === 'ServerTimestampTransform'
  ) {
    return data;
  }
  if (Array.isArray(data)) {
    return data
      .filter((item) => item !== undefined)
      .map((item) => sanitizeFirestoreData(item)) as any;
  }
  const clean: Record<string, any> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      clean[key] = sanitizeFirestoreData(value);
    }
  }
  return clean as any;
}
