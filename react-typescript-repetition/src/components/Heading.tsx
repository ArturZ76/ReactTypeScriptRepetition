type HeadingProps = {
    children: string
}

export function Heading({ children }: HeadingProps) {
    return (
        <>
            <p>{children}</p>
        </>
    )
}