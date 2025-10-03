// import React, { Component } from "react";

// class based components
// export default class useStateComponent extends Component {
//   render() {
//     return <div></div>;
//   }
// }
// alias
import { useState } from "react";

export default function UseStateComponent() {
  const [text, setText] = useState("Admin"); // string
  const [value, setValue] = useState(0); // number
  const [user, setUser] = useState({
    username: "Haris",
    age: 35,
    msg: "Hello Admin",
  });
  console.log(text);
  return (
    <div style={{ textAlign: "center" }}>
      <h1>useState component</h1>
      {/* <h1>{text}</h1>
      <button onClick={() => setText("Haris")}>Click</button> */}
      <h1>{value}</h1>
      <button onClick={() => setValue(value + 1)}>Increment</button>
      <button onClick={() => setValue(0)}>Reset</button>
      <button
        onClick={() => {
          if (value === 0) {
            setValue(0);
            alert("You've reached the minimum limit");
          } else {
            setValue(value - 1);
          }
        }}
      >
        Decrement
      </button>
      <h1>{user.username}</h1>
      <h1>{user.age}</h1>
      <h1>{user.msg}</h1>
    </div>
  );
}

// Mounting of a component -> birth of a component
// re-rendering of a component -> updating of a component
// unmounting of a component - death of a component
