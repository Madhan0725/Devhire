import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { getFirestore, doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { defaultProfile } from '../data/mockData';

// Expose variables from Vite environment
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isConfigured = !!(firebaseConfig.apiKey && firebaseConfig.apiKey !== 'your-api-key');

let app;
let authInstance;
let firestoreInstance;

if (isConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    firestoreInstance = getFirestore(app);
    console.log('[Firebase Service] Initialized successfully with client SDK.');
  } catch (err) {
    console.error('[Firebase Service] Initialization error:', err);
  }
} else {
  console.log('[Firebase Service] Configuration missing or incomplete. Running in Local Storage Sandbox Mode.');
}

// Ensure the local registered users database has a default user for testing
const ensureDefaultLocalUser = () => {
  const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
  const defaultEmail = 'alex.rivera@devhire.io';
  const hasDefault = users.some(u => u.email === defaultEmail);

  if (!hasDefault) {
    const defaultUser = {
      uid: 'user-default-alex',
      email: defaultEmail,
      password: 'password123',
      displayName: 'Alex Rivera',
      emailVerified: true,
      photoURL: defaultProfile.photo,
      profile: {
        ...defaultProfile,
        email: defaultEmail
      }
    };
    users.push(defaultUser);
    localStorage.setItem('devhire_registered_users', JSON.stringify(users));
  }
};

if (!isConfigured) {
  ensureDefaultLocalUser();
}

// ----------------------------------------------------
// Unified Authentication & DB Service Wrapper
// ----------------------------------------------------
export const authService = {
  isRealFirebase: isConfigured,

  // Sign In
  login: async (email, password) => {
    if (isConfigured && authInstance) {
      const userCredential = await signInWithEmailAndPassword(authInstance, email, password);
      // If there is user profile metadata in Firestore, fetch it
      let profile = { ...defaultProfile, email };
      try {
        const docRef = doc(firestoreInstance, 'profiles', userCredential.user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          profile = docSnap.data();
        }
      } catch (e) {
        console.warn('Could not load profile from Firestore:', e);
      }
      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName || email.split('@')[0],
        emailVerified: userCredential.user.emailVerified,
        photoURL: userCredential.user.photoURL || defaultProfile.photo,
        profile
      };
    } else {
      // Local fallback auth
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
          const userMatch = users.find(u => u.email.toLowerCase() === email.toLowerCase());

          if (!userMatch) {
            reject(new Error('Invalid email or password.'));
            return;
          }

          if (userMatch.password !== password) {
            reject(new Error('Invalid email or password.'));
            return;
          }

          resolve({
            uid: userMatch.uid,
            email: userMatch.email,
            displayName: userMatch.displayName,
            emailVerified: userMatch.emailVerified,
            photoURL: userMatch.photoURL,
            profile: userMatch.profile
          });
        }, 800);
      });
    }
  },

  // Register
  register: async (email, password, name) => {
    if (isConfigured && authInstance) {
      const userCredential = await createUserWithEmailAndPassword(authInstance, email, password);
      await firebaseUpdateProfile(userCredential.user, { displayName: name });
      
      const profile = {
        ...defaultProfile,
        name,
        email,
        skills: ['React', 'CSS'],
        experience: [],
        education: [],
        certificates: []
      };

      // Try writing profile to Firestore
      try {
        await setDoc(doc(firestoreInstance, 'profiles', userCredential.user.uid), profile);
      } catch (e) {
        console.warn('Could not write profile to Firestore:', e);
      }

      return {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: name,
        emailVerified: true, // Auto-verified immediately
        photoURL: defaultProfile.photo,
        profile
      };
    } else {
      // Local fallback register
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
          const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());

          if (emailExists) {
            reject(new Error('Email is already registered.'));
            return;
          }

          const newUser = {
            uid: 'user-' + Date.now(),
            email: email,
            password: password,
            displayName: name,
            emailVerified: true, // Auto-verified immediately
            photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop',
            profile: {
              ...defaultProfile,
              name: name,
              email: email,
              skills: ['React', 'CSS'],
              experience: [],
              education: [],
              certificates: []
            }
          };

          users.push(newUser);
          localStorage.setItem('devhire_registered_users', JSON.stringify(users));

          resolve({
            uid: newUser.uid,
            email: newUser.email,
            displayName: newUser.displayName,
            emailVerified: newUser.emailVerified,
            photoURL: newUser.photoURL,
            profile: newUser.profile
          });
        }, 1000);
      });
    }
  },

  // Google Sign In
  signInWithGoogle: async () => {
    if (isConfigured && authInstance) {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(authInstance, provider);
      const email = result.user.email;
      const displayName = result.user.displayName || 'Developer';
      
      let profile = { ...defaultProfile, name: displayName, email };
      try {
        const docRef = doc(firestoreInstance, 'profiles', result.user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          profile = docSnap.data();
        } else {
          await setDoc(docRef, profile);
        }
      } catch (e) {
        console.warn('Could not write/load profile on Google Sign In:', e);
      }

      return {
        uid: result.user.uid,
        email: result.user.email,
        displayName: displayName,
        emailVerified: result.user.emailVerified,
        photoURL: result.user.photoURL || defaultProfile.photo,
        profile
      };
    } else {
      // Local fallback Google Sign In
      return new Promise((resolve) => {
        setTimeout(() => {
          const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
          const email = 'alex.rivera@gmail.com';
          let userMatch = users.find(u => u.email.toLowerCase() === email.toLowerCase());

          if (!userMatch) {
            userMatch = {
              uid: 'google-user-123',
              email: email,
              password: '', // OAuth users have no password
              displayName: 'Alex Rivera',
              emailVerified: true,
              photoURL: defaultProfile.photo,
              profile: defaultProfile
            };
            users.push(userMatch);
            localStorage.setItem('devhire_registered_users', JSON.stringify(users));
          }

          resolve({
            uid: userMatch.uid,
            email: userMatch.email,
            displayName: userMatch.displayName,
            emailVerified: userMatch.emailVerified,
            photoURL: userMatch.photoURL,
            profile: userMatch.profile
          });
        }, 600);
      });
    }
  },

  // Verify Email (Check code or simulate fallback)
  verifyEmail: async (uid, enteredCode) => {
    return true;
  },

  // Resend Verification Email Code
  resendVerificationEmail: async (uid, email, name) => {
    return true;
  },

  // Forgot Password
  forgotPassword: async (email) => {
    if (isConfigured && authInstance) {
      await sendPasswordResetEmail(authInstance, email);
      return true;
    } else {
      // Local fallback forgot password
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
          const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
          if (exists) {
            resolve(true);
          } else {
            reject(new Error('No account found with this email.'));
          }
        }, 600);
      });
    }
  },

  // Sign Out
  logout: async () => {
    if (isConfigured && authInstance) {
      await signOut(authInstance);
      return true;
    } else {
      return true;
    }
  },

  // Update Profile
  updateUserProfile: async (uid, updatedProfile) => {
    if (isConfigured && authInstance && firestoreInstance) {
      try {
        await updateDoc(doc(firestoreInstance, 'profiles', uid), updatedProfile);
      } catch (e) {
        console.warn('Could not update Firestore profile:', e);
      }
    } else {
      // Local fallback profile update
      const users = JSON.parse(localStorage.getItem('devhire_registered_users') || '[]');
      const updatedUsers = users.map(u => {
        if (u.uid === uid) {
          return {
            ...u,
            displayName: updatedProfile.name || u.displayName,
            profile: { ...u.profile, ...updatedProfile }
          };
        }
        return u;
      });
      localStorage.setItem('devhire_registered_users', JSON.stringify(updatedUsers));
    }
  },

  // Save Jobs
  saveUserJobs: async (uid, jobs) => {
    if (isConfigured && firestoreInstance) {
      try {
        await setDoc(doc(firestoreInstance, 'jobs', uid), { jobs });
      } catch (e) {
        console.warn('Could not save jobs to Firestore:', e);
      }
    }
  },

  // Get Jobs
  getUserJobs: async (uid) => {
    if (isConfigured && firestoreInstance) {
      try {
        const docRef = doc(firestoreInstance, 'jobs', uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data().jobs;
        }
      } catch (e) {
        console.warn('Could not retrieve jobs from Firestore:', e);
      }
    }
    return null;
  },

  // Save Calendar Events
  saveUserEvents: async (uid, events) => {
    if (isConfigured && firestoreInstance) {
      try {
        await setDoc(doc(firestoreInstance, 'events', uid), { events });
      } catch (e) {
        console.warn('Could not save events to Firestore:', e);
      }
    }
  },

  // Get Calendar Events
  getUserEvents: async (uid) => {
    if (isConfigured && firestoreInstance) {
      try {
        const docRef = doc(firestoreInstance, 'events', uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data().events;
        }
      } catch (e) {
        console.warn('Could not retrieve events from Firestore:', e);
      }
    }
    return null;
  }
};

export default {
  authService
};
