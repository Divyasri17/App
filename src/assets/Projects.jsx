// 1. Login/Logout UI

import { useState } from "react";

function Login() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  function change(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function Gotowelcome() {
   return
   ( <Welcome />)
  }

  function Welcome({ name }) {
    return (
      <>
        <h1>Welcome {name} now u can use this App</h1>
        <button onClick={LogIn}>Log Out</button>
      </>
    );
  }
  function LogIn() {
    setData({ name: "", email: "", phone: "", password: "" });
  }
  return (
    <>
      <div>
        <input
          type="text"
          name="name"
          value={data.name}
          placeholder="Enter your name"
          onChange={change}
        />
        <input
          type="text"
          name="email"
          placeholder="Enter your Email"
          value={data.email}
          onChange={change}
        />
        <input
          type="text"
          name="phone"
          placeholder="Enter your Phone Number"
          value={data.phone}
          onChange={change}
        />
        <input
          type="text"
          name="password"
          placeholder="Enter your password"
          value={data.password}
          onChange={change}
        />
      </div>
      <button onClick={Gotowelcome}>Submit</button>
    </>
  );
}
export { LogIn };
