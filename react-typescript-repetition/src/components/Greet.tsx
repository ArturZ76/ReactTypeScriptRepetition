type GreetProps = {
    name: string;
    messageCount?: number;
    isLoggedIn: boolean;
}

export const Greet = ({ name, messageCount = 0, isLoggedIn }: GreetProps) => {
    return (
        <>
            {isLoggedIn ? (<>      <h2>Morning...{name}</h2>
                <p>You have {messageCount} unread messages.</p></>) :
                (<h2>welcome...</h2>)
            }
        </>

    )
}
