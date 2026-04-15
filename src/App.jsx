import { useState } from "react";
import Web1 from "./Components/Web1";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Web1 />
      </div>
    </>
  );
}

export default App;
