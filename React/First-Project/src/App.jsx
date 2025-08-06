import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header, { Footer } from './Header';

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
// //   )
// // }
// import React from 'react';

// function App() {
//   return (
//     <div>
//       <h1>Hello World</h1>
//     </div>
//   );
// }

// export default App;

import Manga from "./Manga";
const data1 = {
  Name :"Apple",
  Price:100,
  Intro:"An Apple a day Keep a doctor away",
  Photo:"Apple.jpg",
  soldout:false,
};

const data2 = {
  Name :"Grapes",
  Price:80,
  Intro:"Grapes are healthy fruit",
  Photo:"Grape.jpeg",
  soldout:false,
};
const data3 = {
  Name :"Banana",
  Price:90,
  Intro:"Banana contains lot of health benefits",
  Photo:"Banana.jpeg",
  soldout:true,
};

// const App = () =>{
//   return (
//   // <div>
//   //   <Header/>
//   //   <h1>Car Store</h1> <Car/>
//   //    <Footer/>
    
//   // </div>

//   )
  
// };

// // const Car = () =>{
// //   return <div className='car'>
// //     <img src="public/bmw.jpeg" alt=" " className='car1'/>
// //     <a href="https://www.bmw.in/en/all-models.html?tl=grp-wdpl-bcom-mix-mn-.-nscf-.-.-"><h2>BMW</h2></a>
// //     <img src="public/spots.jpeg" alt=" " className='car2'/>
// //     <a href="https://www.google.com/search?sca_esv=f76fe1cd3d1e0b31&udm=2&fbs=AIIjpHxU7SXXniUZfeShr2fp4giZ1Y6MJ25_tmWITc7uy4KIeioyp3OhN11EY0n5qfq-zEMZldv_eRjZ2XLYc5GnVnMEIxC4WQfoNDH7FwchyAayyomVtyMIlwCjX48LT0TrXSNU5mLhW4DIlZIt3-gwG8mMeXC-Y0JFzx5GBuU59za0o5XLXRovSVas40d3y4gTUxobLZ8-C-h3aNfCXmcENPvCZqzMdA&q=sports+car&sa=X&ved=2ahUKEwj9lsHM_rGOAxVidfUHHaK6KfsQtKgLegQIERAB&biw=770&bih=730&dpr=1.25"><h2>SPORTS CAR</h2></a>
// //     <img src="public/car1.jpeg" alt=" " className='car3'/>
// //     <a href="https://www.astonmartin.com/en/models/valour"><h2>Aston Martin Valour</h2></a>
// //     <img src="public/car2.jpeg" alt=" " className='car4'/>
// //     <a href="https://www.mclaren.com/"><h2> McLaren Automotive  </h2></a>
// //     <img src="public/car3.jpeg" alt=" " className='car5'/>
// //     <a href="https://www.bmw.in/en/all-models.html?tl=grp-wdpl-bcom-mix-mn-.-nscf-.-.-"><h2>BMW CAR</h2></a>
// //     <img src="public/car4.jpeg" alt=" " className='car6'/>
// //     <a href="https://www.hyundai.com/worldwide/en"><h2>Hundai</h2></a>
   
// //   </div>
// // }
 export default App;



