import { Welcome } from "./Welcome";
import Button from "./Button";
import { Hello, HelloWithoutJSX } from "./Hello";
import { UserProfile } from "./UserProfile";
import { ContactForm } from "./ContactForm";
import { StyledForm } from "./StyledForm";
import { CandidateProfile } from "./CandidateProfile";
import "./App.css";

function App() {
  return (
    <div>

      <Welcome name = "bruce" alias = "Batman" />
      <Welcome name = "clark" alias = "Superman" />
      <Welcome name = "diana" alias = "Wonder Woman" />

      <CandidateProfile />
      <StyledForm />
      <ContactForm />
      <UserProfile />
      <Hello />
      <HelloWithoutJSX />
      
      <Button />
    </div>
  );
}

export default App;

