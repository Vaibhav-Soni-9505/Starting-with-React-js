import { useState } from "react";
import "./Lottery.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({n=3,winningSum}) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWinning = sum(ticket) === winningSum;  //this is the winning logic for the sum of ticketnum. 
  // let isWinning = winCondition(ticket) // this is the example of how the function can be passed as a prop.

  let buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div>
      <Ticket ticket={ticket}/>
    <br />
    <h3>{isWinning ? "Congratulations You Won" : ""}</h3>
    <button onClick={buyTicket}>Buy New Ticket</button>
    </div>
  );
}
