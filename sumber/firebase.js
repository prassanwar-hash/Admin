// Sumber firebase.js. Cara membangun ulang ada di PANDUAN.md.
import {initializeApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signInWithCredential,reauthenticateWithPopup,signOut,deleteUser} from 'firebase/auth';
import {getFirestore,connectFirestoreEmulator,doc,onSnapshot,setDoc,deleteDoc} from 'firebase/firestore';
let auth,db;const google=new GoogleAuthProvider();google.setCustomParameters({prompt:'select_account'});
const dok=()=>doc(db,'pengguna',auth.currentUser.uid);
window.FB={
mulai(konfig,saatGanti){const app=initializeApp(konfig);auth=getAuth(app);auth.languageCode='id';db=getFirestore(app);
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8080);window.__masuk=(sub,email)=>signInWithCredential(auth,GoogleAuthProvider.credential(JSON.stringify({sub,email,email_verified:true})));window.__db=()=>({db,doc,setDoc,onSnapshot})}
onAuthStateChanged(auth,u=>saatGanti(u?{id:u.uid,email:u.email||''}:null))},
masuk:()=>signInWithPopup(auth,google),
keluar:()=>signOut(auth),
pantau:(ada,gagal)=>onSnapshot(dok(),s=>ada(s.exists()?s.data():null,s.metadata),gagal),
tulis:d=>setDoc(dok(),d),
// Login ulang diminta Firebase kalau login terakhir sudah lama.
async hapusAkun(){const u=auth.currentUser;if(!EMU&&Date.now()-Date.parse(u.metadata.lastSignInTime)>24e4)await reauthenticateWithPopup(u,google);await deleteDoc(dok());await deleteUser(u)}
};
