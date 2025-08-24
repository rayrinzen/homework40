import React from "react";
import ControlledComponent from "./components/ControlledComponent";
import UncontrolledComponent from "./components/UncontrolledComponent";
import FetchDataComponent from "./components/FetchDataComponent";

function App() {
  return (
    <div>
      <h1>React під контролем: Від стану до запитів</h1>
      <ControlledComponent />
      <UncontrolledComponent />
      <FetchDataComponent />
    </div>
  );
}

export default App;
