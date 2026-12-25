import React from "react";

type InputProps = React.ComponentProps<'input'>;

export function CustomInput(props: InputProps){
    return <input type="text" {...props}/>
}