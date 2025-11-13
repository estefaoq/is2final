import { ReactNode, useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebaseConfig";
import { AuthContext } from "./AuthContext";
import { AuthUser, UserModel } from "../models/UserModel";

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Inicializar el estado del usuario
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser({
          uid: currentUser.uid,
          email: currentUser.email || "",
          displayName: currentUser.displayName || "",
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Función de login
  const login = async (email: string, password: string) => {
    try {
      setError(null);
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      setUser({
        uid: userCredential.user.uid,
        email: userCredential.user.email || "",
        displayName: userCredential.user.displayName || "",
      });
    } catch (err: any) {
      const errorMessage = mapFirebaseError(err.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Función de registro
  const register = async (userData: UserModel) => {
    try {
      setError(null);

      // Crear usuario en Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        userData.password
      );

      // Actualizar perfil del usuario
      await updateProfile(userCredential.user, {
        displayName: `${userData.name} ${userData.lastName}`,
      });

      // Guardar datos adicionales en Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), {
        uid: userCredential.user.uid,
        email: userData.email,
        username: userData.username,
        name: userData.name,
        lastName: userData.lastName,
        documentType: userData.documentType,
        documentNumber: userData.documentNumber,
        phoneNumber: userData.phoneNumber,
        birthDate: userData.birthDate,
        role: userData.role,
        createdAt: new Date(),
      });

      setUser({
        uid: userCredential.user.uid,
        email: userCredential.user.email || "",
        displayName: `${userData.name} ${userData.lastName}`,
        username: userData.username,
        role: userData.role,
      });
    } catch (err: any) {
      const errorMessage = mapFirebaseError(err.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Función de logout
  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
      setUser(null);
    } catch (err: any) {
      const errorMessage = mapFirebaseError(err.code);
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Limpiar errores
  const clearError = () => setError(null);

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Función para mapear errores de Firebase
const mapFirebaseError = (code: string): string => {
  const errors: Record<string, string> = {
    "auth/user-not-found": "Usuario no encontrado",
    "auth/wrong-password": "Contraseña incorrecta",
    "auth/email-already-in-use": "El correo ya está registrado",
    "auth/weak-password": "La contraseña es muy débil",
    "auth/invalid-email": "El correo no es válido",
    "auth/operation-not-allowed": "Operación no permitida",
    "auth/too-many-requests": "Demasiados intentos, intenta más tarde",
  };

  return errors[code] || "Error de autenticación";
};
