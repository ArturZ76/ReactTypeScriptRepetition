import { useState } from "react";
import { Button } from "../Button";

export function LoggedIn() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };
    const handleLoout = () => {
        setIsLoggedIn(false);
    };

    return (
        <div className="flex flex-col mt-1 items-center">
            <div className="flex flex-row justify-around w-50">
                <Button onClick={handleLogin} title="Login" styles="px-3 py-1 rounded bg-cyan-600 text-white font-semibold hover:bg-cyan-500 cursor-pointer" />
                <Button onClick={handleLoout} title="Logout" styles="px-3 py-1 rounded bg-red-600 text-white font-semibold hover:bg-red-500 cursor-pointer" />
            </div>

            <div>User is {isLoggedIn ? 'logged in' : 'logged out'}</div>
        </div>
    )
}