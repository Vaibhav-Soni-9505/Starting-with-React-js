import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Lottery from './Lottery'

function App() {
  // we can also pass a function as a prop
  let winCondition = (ticket)=>{
    return ticket[0] === 0;
  }

  // let winCondition = (ticket)=>{
  //   return ticket.every((num)=>num===ticket[0]);
  // }

  return(
    <div>
      <h1>Lottery Game</h1>
      {/* <Lottery n={3} winCondition={winCondition}/> */}
      <Lottery n={5} winningSum={20}/>
    </div>
  )
}

export default App
