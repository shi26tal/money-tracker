import {doc,setDoc,serverTimestamp,getDoc} from "firebase/firestore"
import { db } from "../firebase"
import type { User } from "firebase/auth"

// This tells TypeScript that the function expects a Firebase user.
export const createUserProfile = async (user: User) => {

    // firestore database - users collection - user.uid document
    await setDoc(doc(db, "users",user.uid),{
        name: user.displayName,
        email: user.email,
        createdAt: serverTimestamp()
    })
}

//uid: string -  We need the user's Firebase UID to identify their specific document.

export const getUserProfile = async(uid: string) => {

    // get garxa nita data so no another argument
   const snapshot = await getDoc(doc(db, "users", uid))

//    checks whether it exists
   if (!snapshot.exists()){
    return null
   }

//    returns stored profile
   return snapshot.data()
}