import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export function Box() {
    const theme = useContext(ThemeContext);
    return (
        <>
            <div className="px-4 py-2 rounded" style={{ backgroundColor: theme.ravenclaw.main, }}>
                <p style={{ color: theme.ravenclaw.text }}>Ravenclaw</p>
            </div>
            <div className="px-4 py-2 rounded mt-3" style={{ backgroundColor: theme.griffindor.main, }}>
                <p style={{ color: theme.griffindor.text }}>Griffindor</p>
            </div>
        </>
    )
}