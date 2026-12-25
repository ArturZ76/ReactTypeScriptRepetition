import { type PersonTypes } from "../types/Person_Types"

export const Person = ({ name }: PersonTypes) => {
    return (
        <>
            <p>{name.fName} {name.lName}</p>
        </>
    )
}