import { type Name } from "../types/Person_Types"

type WeasleysProps = {
    nameList: Name[]
}

export const Weasleys = ({ nameList }: WeasleysProps) => {
    return (

        <div>
            {nameList.map((name, index: number) =>
                <div key={index}>
                    <h2 >{name.fName} {name.lName}</h2>
                </div>
            )}
        </div>
    )
}