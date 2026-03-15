import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UserForm from './components/UserForm'
import Main from './components/Main';
import Approutes from "./routes/Approutes";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div style={{width:'95vw' , height:"95vh" , justifyContent:"center" , display:"flex" , backgroundColor:"gray" , overflow:"hidden" }} >

    
     {/* <UserForm /> */}
     <Main />
     <Approutes/>
     </div>
    </>
  )
}

export default App
