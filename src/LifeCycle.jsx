 import React, { useEffect, useState } from "react";

function LifeCycle() {
  const [count, setcount] = useState(0);
  const [name, setname] = useState("moon");

  useEffect(() => {
    console.log("Effect ran - Name is:", name);
    return () => {
      console.log("Cleanup - Previous name was:", name);
    };
  }, [name]);

  const handleadd = () => {
    setcount(count + 1);
  };

  const handlename = () => {
    setname("sun");
  };

  return (
    <div>
      <h1>Hook - useEffect</h1>
      <p>
        Count: {count} | Name: {name}
      </p>
      <button onClick={handleadd}>Add</button>
      <br></br>
      <button onClick={handlename}>Change</button>
    </div>
  );
}

export default LifeCycle;
