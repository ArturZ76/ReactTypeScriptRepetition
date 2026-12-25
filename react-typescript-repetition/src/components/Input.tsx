type InputProps = {
    value: string;
    handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({ value, handleChange }: InputProps) {
    // const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) =>{
    //     console.log(event)
    // }
    return <input
        className="w-80 bg-[#f1efef] rounded-md border border-gray-200 mt-2 py-2" type="text"
        value={value}
        onChange={handleChange}
    />
}