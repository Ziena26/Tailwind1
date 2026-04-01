import { useState } from "react";
//import Web1 from "./Components/Web1";
import Web2 from "./Components/Web2";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Web2 />
      </div>
    </>
  );
}

export default App;
