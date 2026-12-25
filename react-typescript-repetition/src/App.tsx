// import { Greet } from "./components/Greet";
import { Person } from "./components/Person";
// import { Weasleys } from "./components/Weasleys";
// import { Status } from "./components/Status";
import { Heading } from "./components/Heading";
import { Price } from "./components/Price";
// import { Input } from "./components/Input";
import { StyledContainer } from "./components/StyledContainer";
// import { CustomButton } from "./components/html/Button";
// import { LoggedIn } from "./components/state/LoggedIn";
// import { HogwartsStudent } from "./components/state/HogwartsStudent";
// import { Counter } from "./components/reducerExample/Counter";
// import { ThemeContextProvider } from "./components/context/ThemeContextProvider";
// import { Box } from "./components/context/Box";

// import { Student } from "./components/context/Student";
// import { StudentContextProvider } from "./components/context/StudentContextProvider";

// import { Private } from "./components/auth/Private";
// import { Profile } from "./components/auth/Profile";
// import { List } from "./components/generics/List";
// import { RandomNumber } from "./components/restriction/RandomNumber";
// import { Toast } from "./components/templateLiterals/Toast";
import Text from "./components/polymorfic/Text";


function App() {
  const personName = {
    fName: "Hermiona",
    lName: "Granger"
  }

  // const weasleys = [
  //   {
  //     fName: "Ron",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "Ginny",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "George",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "Fred",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "Percy",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "Charlie",
  //     lName: "Weasley"
  //   },
  //   {
  //     fName: "Bill",
  //     lName: "Weasley"
  //   }
  // ]

  return (

    <div className="flex flex-col justify-center items-center">
      <h1 className="text-3xl text-blue-900">React TypeScript Repetition</h1>
      {/* <Private isLoggedIn={true} component={Profile}/> */}
      {/* <Greet name="Artur" isLoggedIn={true} /> */}
      <Person name={personName} />
      {/* <Weasleys nameList={weasleys} /> */}
      {/* <Status status="loading" /> */}
      <Price>
        <Heading>The House Cup goes to Ravenclaw</Heading>
      </Price>
      {/* <Input value="" handleChange={(event) => console.log(event)} /> */}
      <StyledContainer styles={{ border: '1px solid black', marginTop: "20px", borderRadius: '5px' }} clasName="text-2xl px-2 py-1 font-semibild" />

      {/* <LoggedIn /> */}
      {/* <HogwartsStudent /> */}
      {/* <Counter /> */}
      {/* <ThemeContextProvider>
        <Box />
      </ThemeContextProvider> */}
      <br />
      {/* <StudentContextProvider>
        <Student />
      </StudentContextProvider> */}
      {/* <List
        items={weasleys}
        onClick={(item) => console.log(item.fName)}
        renderItem={(item) => (
          <span>{item.fName} {item.lName}</span>
        )}
      /> */}

      {/* <RandomNumber value={10} isPositive/>
      <Toast position="center"/> */}

      {/* <CustomButton variant="primary" onClick={()=> console.log("Primary")}>Primary Button</CustomButton> */}

      <Text as='h1' size='lg'>Heading</Text>
      <Text as='p' size="md">Paragraph</Text>
      <Text as='label' htmlFor='id' size="sm" color="primary">label</Text>


    </div>

  )
}

export default App
