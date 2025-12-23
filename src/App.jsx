 import React, { useState } from "react";
// import ReactHookForm from "./ReactHookForm";
// import Counter from "./Counter";
// import ApiCall from "./ApiCall";
// import ApiCall2 from "./ApiCall2";
// import Movies from "./Movies";
// import LifeCycle from "./LifeCycle";
// import ApiCallHook from "./ApiCallHook";
// import FormState from "./FormState";
import TodoList from "./TodoList";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // Define state for close
  const [close, setClose] = useState(true);

  // Function to toggle close
  const handleClose = () => {
    setClose(false);
  };

  return (
    <div>
      {/* <Counter /> */}

      {/* <ApiCall /> */}

      {/* <ApiCall2 /> */}

      {/* <ApiCallHook/> */}

      {/* <FormState/> */}

      {/* <ReactHookForm/> */}

      <TodoList/>


 
{/* 
       {close ? <h1>      <LifeCycle /></h1> : ""}
      
      <br />
      <br />
      <br />

      <button onClick={handleClose}>close</button> */}

      {/* 
      <Movies name={"idly kadai"} rating={5} />
      <Movies name={"idly kadai"} rating={5} />
      <Movies name={"idly kadai"} rating={5} />
      */}

      {/* 
      <h1>The Lottery</h1>
      <p>
        "The Lottery" is a short story by Shirley Jackson that was first published
        in The New Yorker on June 26, 1948. The story describes a fictional small
        American community that observes an annual tradition known as "the lottery",
        which is intended to ensure a good harvest and purge the town of bad omens.
      </p>
      <img
        src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRnch3tp3Of5atLMReWbNf3m1EKZdFXQf0fEBhWLqcuAYSErj_7"
        alt="The Lottery"
      />
      <br />
      <button>Click More</button>
      */}
    </div>
  );
}

export default App;
