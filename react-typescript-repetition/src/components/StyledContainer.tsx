type StyledContainerProps = {
    styles: React.CSSProperties;
    clasName?: string;
}

export function StyledContainer({styles, clasName}: StyledContainerProps){
    return(
        <div style={styles}>
            <p className={clasName}>Text content</p>
        </div>
    )
}