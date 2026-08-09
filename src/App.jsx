import { useState } from 'react'
import './App.css'

function Welcome (){
  return <h2>welcome vishwas</h2>;
}

function Button(){
 return <button>Cilck me</button>
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>codeevolution react course</h1>
      <Welcome/>
      <Button/>
    </div>
    
  )
}

export default App