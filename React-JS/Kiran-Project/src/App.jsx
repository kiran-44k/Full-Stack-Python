// import React,{useState} from 'react';
// import Counter from './Counter';
//  import Student from './Student';
//  import Product from './Product';
// import Android from './Android';
// import './App.css';
// import './index.css';
// import Count from'./Count';
// import Parent from './Parent';
// import { createContext } from 'react';
// import Child from './Child';
// import GrandChild from './GrandChild';
// import { BrowserRouter,Routes,Route } from 'react-router-dom';
// import Home from './Home';
// import About from './About';

// const products = [
//   {
//     id: 1,
//     photo: 'moto.jpg',
//     name: 'Motorola Edge 50 Fusion',
//     price: '23,000',
//     description: 'Motorola Edge 50 Fusion 5G (Marshmallow Blue, 8GB RAM, 128GB Storage)',
//     soldout: 'Stock Available',
//   },
//   {
//     id: 2,
//     photo: 'one.jpg',
//     name: 'OnePlus Nord CE5',
//     price: '28,999',
//     description: '2 GB RAM + 256 GB ROM Black Infinity',
//     soldout: 'Stock Not Available',
//   },
//   {
//     id: 3,
//     photo: 'sam.jpg',
//     name: 'Samsung Galaxy S24 Ultra 5G',
//     price: '82,899',
//     description: 'Samsung Galaxy S24 Ultra 5G AI Smartphone (Titanium Gray, 12GB, 256GB Storage)',
//     soldout: 'Stock Available',
//   },
//   {
//     id:4,
//     photo:'not.jpg',
//     name:'Nothing Phone (3A) 5G',
//     price:'25,480',
//     description:'Nothing Phone (3A) 5G (White, 8GB RAM, 256GB Storage)',
//     soldout:'Stock Not Available'

//   },
//   {
//     id:5,
//     photo:'vivo.jpg',
//     name:'Vivo V30e',
//     price:'25,999',
//     description:'V30e 5G (Silk Blue, 8GB RAM, 256GB Storage)',
//     soldout:'Stock Available'

//   },
//   {
//     id:6,
//     photo:'Goo.jpg',
//     name:'Google Pixel 8a 5G',
//     price:'37,999',
//     description:'Google Pixel 8a 5G (SkyBlue)',
//     soldout:'Stock Available'

//   },
//   {
//     id:7,
//     photo:'oppo.jpg',
//     name:'Oppo K13 5G',
//     price:'17,848',
//     description:'Oppo K13 5G (7000mAh Gen 4)',
//     soldout:'Stock Not Available'

//   },
//   {
//     id:8,
//     photo:'real.jpg',
//     name:'Realme P3 5G',
//     price:'16,999',
//     description:'Realme P3 5G (128 GB , 8GB)',
//     soldout:'Stock Available'

//   },
  
// ];

// const App = () => (
//   <div className="product-grid">
//     {products.map((product) => (
//       <Android key={product.id} {...product} />
//     ))}
//   </div>
// );

// export default App;
// const StudentData = [
//   {
//     id:1,
//     name: "Chintu",
//     course: "CSE",
//     yearOfJoining: 2023,
//     yearOfPassout: 2027,

// },
// {
//     id:2,
//     name: "Laddu",
//     course: "CSE",
//     yearOfJoining: 2023,
//     yearOfPassout: 2027,

// },
// {
//     id:3,
//     name: "Lucky",
//     course: "CSE",
//     yearOfJoining: 2023,
//     yearOfPassout: 2028,

// },
// ];
// const products = [
//   {
//     id:1,
//     name:'Motorola Edge 50 Fusion',
//     price:'22,999', 
//   },
//   {
//     id:2,
//     name:'Oppo K13 5G',
//     price:'17,999', 
//   },
//   {
//     id:3,
//     name:'Sumsung s24 Ultra',
//     price:'82,999', 
//   },
// ]



// function App(){
//   return(
//    <div>
    {/* {StudentData.map((student) => ( 
    <Student StudentData={student} key={student.id} />))} */}
     {/* With out map function
     <Student StudentData={StudentData[0]}/>
    <Student StudentData={StudentData[1]}/>
    <Student StudentData={StudentData[2]}/>  */}

    {/* {products.map((product) => (
      <Product products={product} key={product.id}/>
    ))}
  </div>
  )
}
export default App */}




// function App(){
//   return(
//     <>
//     {<Counter/>}
//     {<Count/>}
//     </>
//   );
// };
// export default App;
// function App() {
//   return(
//     <div>
//       {<Parent name="Chintu"/>}
//     </div>
//   )
  
// }
// export default App


// function App() {
//   const userContext = createContext();
//   const name="Chintu";
//   const fav ="Lucky";
//   return(
//     <div>
//       <userContext.Provider value={{name , fav}}>
      {/* <Parent name={{name,fav}}/>
      <Child name={{name,fav}}/> */}
      // <GrandChild/>
//       </userContext.Provider>

//     </div>
//   )
  
// }
// export default App
// import React from 'react';
// import { BrowserRouter,Routes,Route } from 'react-router-dom';
// import Home from './Home';
// import About from './About';
// import User from './User';
// import Contact from './Contact';
// import NotFound from './NotFound';
// import Users from './Users';
// import NavBar from './NavBar';
// import Userss from './Userss';

// const App = () =>{
//   return <BrowserRouter>
//     <NavBar/>
//   <Routes>
//     <Route path='/' element={<Home/>}></Route>
//     <Route path='/about' element={<About/>}></Route>
//     <Route path='/product/:id' element={<User/>}></Route>
//     <Route path='/contact' element={<Contact/>}></Route>
//     <Route path='*' element={<NotFound/>}></Route>
   
//     <Route path='/user/:username' element={<Users/>}></Route>
//     <Route path='/userss' element={<Userss/>}></Route>
//   </Routes>


//   </BrowserRouter>
// };
// export default App;
import React from "react";
import MahabubabadInfo from "./MahabubabadInfo";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <MahabubabadInfo />
    </div>
  );
}

export default App;
