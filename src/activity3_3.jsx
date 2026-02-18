import { useState, useRef } from "react";

export default function App() {
  const [mName, setMName] = useState("");
  const [mText, setMText] = useState("");

  const uRef = useRef();
  const [uText, setUText] = useState("");

  return (
    <>
      <h2>Managed Form</h2>
      <form onSubmit={(e) => { e.preventDefault(); setMText(mName); }}>
        <input value={mName} onChange={(e) => setMName(e.target.value)} />
        <button>Submit</button>
      </form>
      <p>My name is {mText}</p>

      <hr />

      <h2>Unmanaged Form</h2>
      <form onSubmit={(e) => { e.preventDefault(); setUText(uRef.current.value); }}>
        <input ref={uRef} />
        <button>Submit</button>
      </form>
      <p>My name is {uText}</p>
    </>
  );
}