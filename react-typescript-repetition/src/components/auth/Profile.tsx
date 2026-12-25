
export type ProfileProps = {
    name: string;
}

export function Profile({ name }: ProfileProps) {
    return <div>Private Profile Component. Name: {name}</div>
}