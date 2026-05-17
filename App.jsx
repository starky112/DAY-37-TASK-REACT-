import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Layout from "./Layout";
import UserCard from "./UserCard";
import Button from "./Button";


// import React from "react";
// import DarkMode from "./DarkMode";

// function App() {
//   return (
//     <div>
//       <DarkMode />
//     </div>
//   );
// }

// export default App;



import React from "react";
import LivePreview from "./LivePreview";

function App() {
  return (
    <div>
      <LivePreview />
    </div>
  );
}

export default App;

