import { useEffect, useState } from "react";
function UseEffectComponent() {
  const [size, setSize] = useState(window.innerWidth);
  useEffect(() => {
    window.addEventListener("resize", () => {
      setSize(window.innerWidth);
      console.log("resizing window");
    });
  }, [size]); // dependency array
  // console.log("component rendered here");

  return (
    <div className="text-center">
      <h1 className="text-2xl font-semibold">useEffect Component</h1>
      <h1 className="text-2xl font-bold">{size}px</h1>
    </div>
  );
}

export default UseEffectComponent;
