import logo from "./assets/react.svg";
export function App() {
  let myname = "haris";
  let sum = 9 / 3;
  return (
    <div>
      <h1 style={{ backgroundColor: "red", color: "white" }}>Hello React</h1>
      <p>This is just a paragraph</p>
      <img src={logo} alt="" />
      <h1>{sum}</h1>
      <AnotherComponent />
    </div>
  );
}

export function AnotherComponent() {
  return (
    <div>
      <h1>Another Component</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, labore ad.
        Vero repellat, quasi error commodi doloremque at vitae magni vel nulla
        placeat aspernatur minima architecto libero rerum delectus enim.
      </p>
    </div>
  );
}
