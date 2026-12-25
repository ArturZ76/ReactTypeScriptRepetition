import { useRef, useEffect } from "react";

export function DomRef() {
    const inputRef = useRef<HTMLInputElement>(null!); //foxus without optional chaining

    useEffect(() => {
        inputRef.current?.focus();

    }, [])

    return (
        <div>
            <input type="text" ref={inputRef} />
        </div>
    )
}