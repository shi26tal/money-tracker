import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";

type SignupProps = {
  name: string;
  email: string;
  password: string;
};

type LoginProps = {
    email: string,
    password: string
}

export const signup = async ({ name, email, password }: SignupProps) => {
  // Creates a new Firebase Authentication account using the email and password.
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  // Firebase returns a user object containing information such as: uid: Unique user ID, email: User's email, displayName: Initially empty

  // Updates the Firebase user's profile with the full name entered during registration.
  await updateProfile(userCredential.user, {
    displayName: name,
  });

  // Returns the created user so our React component can use their information.
  return userCredential.user;
};

export const login = async ({email, password}: LoginProps) => {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return userCredential;
};
