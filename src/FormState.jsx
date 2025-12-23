import React, { useState } from "react";

export default function FormState() {
  const [name, setname] = useState("");
  const [mobile, setmobile] = useState("");
  const [email, setemail] = useState("");
  const [ishide, setishide] = useState(false);

  const handlename = (e) => {
    setname(e.target.value);
  };

  const handlemobile = (e) => {
    setmobile(e.target.value);
  };

  const handlemail = (e) => {
    setemail(e.target.value);
  };

  const handlehide = (e) => {
    e.preventDefault(); // prevent page reload
    setishide(true);
  };

  return (
    <div>
      <h1>Details Form</h1>

      <form>
        <label>FirstName</label>
        <input onChange={handlename} placeholder="Enter" />

        <br />

        <label>Number</label>
        <input onChange={handlemobile} type="number" placeholder="Enter" />

        <br />

        <label>Email</label>
        <input onChange={handlemail} type="email" placeholder="Enter" />

        <br />

        <button onClick={handlehide}>Submit</button>
      </form>

      {ishide && (
        <div>
          <h1>{name}</h1>
          <h2>{mobile}</h2>
          <h3>{email}</h3>
        </div>
      )}
    </div>
  );
}
