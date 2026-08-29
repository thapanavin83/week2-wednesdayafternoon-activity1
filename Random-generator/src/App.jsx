import { useState } from "react";
import Random from "./random.jsx";
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return <>
  <Random
  min={1}
  max={20}
  />
  </>;
}

export default App;