type ButtonProps = {
    variant: 'primary' | 'secondary';
    children: string;
} & Omit<React.ComponentProps<'button'>, 'children'> ; //restrict children to only string not ReactNode

export function CustomButton({ variant, children, ...rest }: ButtonProps) {
    return <button className={`class-with-${variant}`} {...rest}>{children}</button>
}