import { useContext } from "react";
import { StudentContext } from "./StudentContext";
import { Button } from "../Button";

export function Student() {

    const studentContext = useContext(StudentContext);

    const handleLogin = () => {
        if (studentContext) {
            studentContext.setStudent({
                name: "Harry Potter",
                spell: "Expecto Patronum",
            })
        }
    };
    const handleLogout = () => {
        if (studentContext) {
            studentContext.setStudent(null);
        }
    };

    return (
        <div>
            <div className="flex flex-row justify-around w-50">
                <Button onClick={handleLogin} title="Login" styles="px-3 py-1 rounded bg-cyan-600 text-white font-semibold hover:bg-cyan-500 cursor-pointer" />
                <Button onClick={handleLogout} title="Logout" styles="px-3 py-1 rounded bg-red-600 text-white font-semibold hover:bg-red-500 cursor-pointer" />
            </div>
            <p>Student name: {studentContext?.student?.name}</p>
            <p>Student favourite spell: {studentContext?.student?.spell}</p>
        </div>
    )
}