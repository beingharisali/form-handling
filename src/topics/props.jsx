import React from "react";

function Props() {
  return (
    <div>
      <h1>Hello Props</h1>
      <Product username="admin" age={56} />
    </div>
  );
}

export default Props;

function Product({ username, age }) {
  //   const { username, age } = props;
  return (
    <div>
      <h1>Product Component</h1>
      <h1>{username}</h1>
      <p>{age}</p>
    </div>
  );
}
