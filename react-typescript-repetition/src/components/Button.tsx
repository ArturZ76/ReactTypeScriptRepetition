type ButtonProps = {
    onClick: () => void;
    title: string;
    styles: string;
}

export function Button({ onClick, title, styles }: ButtonProps) {

    return <button 
    className={styles} 
    onClick={onClick}>{title}</button>

}