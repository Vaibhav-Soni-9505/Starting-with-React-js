import { useState } from "react";

export default function Form() {
  // let[fullName,setFullName] = useState("");
  // let[userName, setuserName] = useState("");

  let [formData, setformData] = useState({
    fullName: "",
    userName: "",
    password:""
  });

  // let handleInputValue = (event)=>{
  //     setFullName(event.target.value)
  // }

  // let handleUserName = (event)=>{
  //     setuserName(event.target.value)
  // }

  let handleInputChange = (event) => {
    setformData((currData) => {
      return { ...currData, [event.target.name]: event.target.value };
    });
  };

  let handleformsubmit = (e)=>{
    e.preventDefault();
    console.log(formData);
    setformData({
        fullName:"",
        userName:"",
        password:""
    })
  }

  return (
    <form action="/" onSubmit={handleformsubmit}>
      <label htmlFor="fullName">Full Name: </label>
      <input
        type="text"
        id="fullName"
        placeholder="enter fullName"
        value={formData.fullName}
        onChange={handleInputChange}
        name="fullName"
      />
      <br />
      <label htmlFor="username">Username: </label>
      <input
        type="text"
        id="username"
        placeholder="enter Username"
        value={formData.userName}
        onChange={handleInputChange}
        name="userName"
      />
      <br />
      <label htmlFor="password">Password: </label>
      <input
        type="password"
        id="password"
        placeholder="enter Password"
        value={formData.password}
        onChange={handleInputChange}
        name="password"
      />
      <br />
      <button>Submit</button>
    </form>
  );
}
