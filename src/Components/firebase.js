import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
    apiKey: "AIzaSyAFm-NP9NNPW8iHEKiecK1zdzyHmiuKlO0",
    authDomain: "netflix-clone-3c058.firebaseapp.com",
    projectId: "netflix-clone-3c058",
    storageBucket: "netflix-clone-3c058.firebasestorage.app",
    messagingSenderId: "1035046812694",
    appId: "1:1035046812694:web:c3b00f408f022199a04937"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app)

const signup = async (name, email, password) => {
    try {

        const res = await createUserWithEmailAndPassword(auth, email, password)
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })

    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email, password) => {

    try {

        await signInWithEmailAndPassword(auth, email, password);

    } catch (error) {

        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}

const logout = () => {

    signOut(auth);
}

export { app, auth, db, login, signup, logout };