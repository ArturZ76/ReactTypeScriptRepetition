import type React from "react"

type PriceProps = {
    children: React.ReactNode;
}

export function Price({ children }: PriceProps) {
    return (
        <>
            <h2>{children}</h2>
        </>
    )



}