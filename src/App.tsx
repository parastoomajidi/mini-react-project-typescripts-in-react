import React from 'react';

import './App.css';
import { Person } from './Person';

function App() {
  return (
    <div className="App">
      <Person
      name={"parastoo dev"}
      email={"parastooDev@gmail"}
      courses={["TS", "SQL"]}

      />

    </div>
  );
}

export default App;
