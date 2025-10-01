import { initializeApp } from "firebase/app";
import { 
    createUserWithEmailAndPassword, 
    getAuth, 
    signInWithEmailAndPassword, 
    signOut} from "firebase/auth";
import { addDoc, 
        collection, 
        getFirestore} from "firebase/firestore"
import { toast } from "react-toastify";
 
const firebaseConfig = {
  apiKey: "AIzaSyA496T3697zqmPsEwOycgLmk4PHw7RW_Dw",
  authDomain: "netflix-clone-478b3.firebaseapp.com",
  projectId: "netflix-clone-478b3",
  storageBucket: "netflix-clone-478b3.firebasestorage.app",
  messagingSenderId: "139958596282",
  appId: "1:139958596282:web:341829828d5aeaa4ff8883"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
    toast.success("Account created successfully! 🎉");
  } catch (error) {
    console.log(error.code);
    let message = "Something went wrong. Please try again.";

    switch (error.code) {
      case "auth/email-already-in-use":
        message = "This email is already registered.";
        break;
      case "auth/invalid-email":
        message = "Invalid email address.";
        break;
      case "auth/weak-password":
        message = "Password should be at least 6 characters.";
        break;
      default:
        message = error.message;
    }

    toast.error(message);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    toast.success("Signed in successfully ✅");
  } catch (error) {
    console.log(error.code);
    let message = "Something went wrong. Please try again.";

    switch (error.code) {
      case "auth/invalid-email":
        message = "Invalid email address.";
        break;
      case "auth/user-not-found":
        message = "No account found with this email.";
        break;
      case "auth/wrong-password":
        message = "Incorrect password. Please try again.";
        break;
      default:
        message = error.message;
    }

    toast.error(message);
  }
};

const logout = () => {
  signOut(auth);
  toast.info("You have been logged out 👋");
};


export {auth, db, login, signup, logout};