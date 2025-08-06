# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# React pure component
import React, { useState } from 'react'                       
import viteLogo from '/vite.svg'
import './App.css'
// import React from "react";


const App = () =>{
    const h1 = React.createElement("h1",{style:{color:"green"}},"Welcome to JSX");
    const p = React.createElement("p",{style:{fontSize:"30px"}},"Iam Lucky");

    return <div>
        {h1}
        {p}
    </div>
};
export default App;






import React, { useState } from 'react'                       
import viteLogo from '/vite.svg'
import './App.css'
// import React from "react";

import Student from "./Student";
import Training from "./Training";
const data = {
    name:"Kumar",
    course:"CES",
    clg:"MLRD",
};
const App = () =>{
    return (<div>
        <Student data1={data}/>
        <Student name="Kiran"/>
        <Student Br="CSE"/>
        <Student clg="MRCET"/>
        <Training course="REACT_JS"/><hr/>
        <Student name="Chintu"/>
        <Student Br="CSE"/>
        <Student clg="MRCET"/>
        <Training course="CSS"/><hr/>
        <Student name="Lucky"/>
        <Student Br="CSE"/>
        <Student clg="MRCET"/>
        <Training course="FullStack Python"/>
    </div>
    );
};
export default App;
 