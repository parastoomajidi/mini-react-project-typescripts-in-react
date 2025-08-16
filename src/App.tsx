import React from 'react';

import './App.css';
import { Person, Country } from './Person';


function App() {
  // define func
  const getAge =(name :string) : number =>{
    return 41

  } 

  const age :number = getAge("parastoo")
return (
    <div className="App">
      <Person
      name={"parastoo dev"}
      email={"parastooDev@gmail"}
      courses={["TS", "SQL"]}
      country= {Country.Iran3}
      />
    </div>
  );
}

export default App;
