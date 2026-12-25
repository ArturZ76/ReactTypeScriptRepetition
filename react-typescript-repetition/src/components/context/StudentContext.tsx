import { createContext } from "react";

type StudenContextType = {
    student: AuthStudent | null;
    setStudent: React.Dispatch<React.SetStateAction<AuthStudent | null>>;
}

export type AuthStudent = {
    name: string;
    spell: string
}

export const StudentContext = createContext<StudenContextType | null>({} as StudenContextType);
