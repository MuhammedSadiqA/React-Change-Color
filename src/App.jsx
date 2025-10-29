import { useState } from 'react'
import './App.css'

function App() {

 const [bg, setBg] = useState("blue");


  const changecolor=()=>{
    const colors=["red", "green", "yellow", "pink", "purple", "orange", "grey"];
    const randomcolor= colors[Math.floor(Math.random()*colors.length)]
    setBg(randomcolor)
  }



  return (
    <div className='d-flex justify-content-center align-items-center flex-column'  style={{ backgroundColor: bg,height:'100vh',margin:'0px',textAlign: "center", padding: "50px" }}> 
    <h2 className='fs-1'>Hello, Sadiq!</h2>
    <button onClick={changecolor}>
      change background
    </button>
    </div>
  )
}

export default App
