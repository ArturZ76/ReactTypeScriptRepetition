import { useState } from "react";
import { Button } from "../Button";

type AuthStudent = {
    name: string;
    address: string;
}

export function HogwartsStudent() {
    const [student, setStudent] = useState<AuthStudent | null>(null);
    // const [student, setStudent] = useState<AuthStudent>({} as AuthStudent); //type assetion only if state will not be null
    const handleLogin = () => {
        setStudent({
            name: "Ron",
            address: "The Burrow—outskirts of Ottery St Catchpole, Devon, England"
        })
    }

    const handleLoout = () => {
        setStudent(null);
    }

    return (
        <div className="flex flex-col mt-1 items-center">
            <div className="flex flex-row justify-around w-50">
                <Button onClick={handleLogin} title="Login" styles="px-3 py-1 rounded bg-cyan-600 text-white font-semibold hover:bg-cyan-500 cursor-pointer" />
                <Button onClick={handleLoout} title="Logout" styles="px-3 py-1 rounded bg-red-600 text-white font-semibold hover:bg-red-500 cursor-pointer" />
            </div>

            <div>Student name: {student?.name}</div>
            <div>Student address: {student?.address}</div>
        </div>
    )

}