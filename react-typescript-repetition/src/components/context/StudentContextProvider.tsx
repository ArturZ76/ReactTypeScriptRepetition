import { useState } from "react";
import { type AuthStudent, StudentContext } from "./StudentContext";



type StudentContextProviderProps = {
    children: React.ReactNode;
}

export function StudentContextProvider({ children }: StudentContextProviderProps) {
    const [student, setStudent] = useState<AuthStudent | null>(null);

    return <StudentContext value={{student, setStudent}}>{children}</StudentContext>
}