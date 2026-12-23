/* Source de js/vendor/firebase.js. Pour reconstruire (rarement utile) :
   npm i firebase esbuild && npx esbuild tools/firebase-src.js --bundle --minify --format=esm --outfile=js/vendor/firebase.js */
import { initializeApp } from 'firebase/app';
import { initializeAuth, connectAuthEmulator, indexedDBLocalPersistence, browserLocalPersistence, browserPopupRedirectResolver, GoogleAuthProvider, EmailAuthProvider, signInWithPopup, reauthenticateWithPopup, reauthenticateWithCredential, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification, signOut, deleteUser } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, doc, getDoc, deleteDoc, runTransaction, serverTimestamp } from 'firebase/firestore/lite';

export async function ouvrir({ emulateur, ...config }, avecGoogle) {
  const app = initializeApp(config);
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence], ...(avecGoogle ? { popupRedirectResolver: browserPopupRedirectResolver } : {}) });
  const db = getFirestore(app); auth.languageCode = 'fr';
  if (emulateur) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectFirestoreEmulator(db, '127.0.0.1', 8080); }
  await auth.authStateReady();
  const ref = uid => doc(db, 'utilisateurs', uid), fenetre = () => { const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return p; };
  return {
    session: async () => auth.currentUser,
    creer: async (m, p) => (await createUserWithEmailAndPassword(auth, m, p)).user,
    entrer: async (m, p) => (await signInWithEmailAndPassword(auth, m, p)).user,
    google: async () => (await signInWithPopup(auth, fenetre(), browserPopupRedirectResolver)).user,
    oubli: m => sendPasswordResetEmail(auth, m),
    confirmer: () => sendEmailVerification(auth.currentUser),
    prouver: p => p != null ? reauthenticateWithCredential(auth.currentUser, EmailAuthProvider.credential(auth.currentUser.email, p)) : reauthenticateWithPopup(auth.currentUser, fenetre(), browserPopupRedirectResolver),
    sortir: () => signOut(auth), supprimer: () => deleteUser(auth.currentUser),
    existe: async uid => (await getDoc(ref(uid))).exists(), effacer: uid => deleteDoc(ref(uid)),
    /* Lit la version du compte, calcule la nouvelle et l’écrit, sans jamais écraser un autre appareil. */
    echanger: (uid, calcul, max) => runTransaction(db, async t => {
      const s = await t.get(ref(uid)), r = calcul(s.exists() ? s.data() : null); if (r.rien) return r;
      const etat = JSON.stringify(r.etat); if (etat.length > max) throw { code: 'plein' };
      t.set(ref(uid), { etat, n: r.n, v: 1, maj: serverTimestamp() }); return r;
    })
  };
}
