import { createContext } from "react";
import { AuthContextType } from "../models/UserModel";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
