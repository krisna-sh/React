import { useState } from 'react'
import './App.css'

function App(props) {
  const [text, setText] = useState(props.name);

  function endTheWorld() {
    if (text === "Hello world") {
      setText("End the world");
    } else {
      setText("Hello world");
    }
  }

  return (
    <>
      <h1>{text}</h1>
      <button onClick={endTheWorld}>click</button>
    </>
  );
}

export default App;