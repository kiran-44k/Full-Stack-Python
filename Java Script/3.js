// 3/07/2025



// function dc(){
//     alert("Double click");
// }
// const btn = document.getElementById("btn");
// console.log(btn);



// function btnEvent(){
//     document.body.style.backgroundColor = "magenta";
//     btn.style.backgroundColor = "blueviolet";
//     btn.textContent="😊";
// }
// btn.addEventListener("click",btnEvent);

// btn.addEventListener("dblclick",()=>{
//     btn.textContent="double 👍click";
// });

// const span = document.querySelector("span");
// console.log(span);
// span.addEventListener("mouseover",(event)=>{
//     event.target.style.backgroundColor= "orange";
//     event.target.style.fontSize = "50px";
//     console.log(event);
//     span.textContent ="REACT";
// });

// span.addEventListener("mouseout",(event)=>{
//     event.target.textContent ="react concept";
// });

// // span.addEventListener("focusin",(event)=>{
// //     event.target.textContent ="JavaScript";
// // });



// const key = document.querySelector("#key");
// console.log(key);

// key.addEventListener("keyup",(event)=>{
//     event.target.textContent=`the key you entered is ${event.key}`;
//     event.target.style.backgroundColor = "orange";
//     console.log(event.target);
    
// });

// key.addEventListener("keydown",(event)=>{
//     event.target.textContent="Keydown";
//     event.target.style.backgroundColor = "yellow";
//     console.log(event.target);
    
// });

// const input = document.querySelector(".input");
// const inputbtn = document.getElementById("inputbutton");
// inputbtn.addEventListener("click",()=>{
//     console.log(input.value);
    
// });

// input.addEventListener("input",()=>console.log(input.value));




const value = document.querySelector(".value");
const inc = document.getElementById("in");
const dec = document.getElementById("de");
const res = document.getElementById("re");

let count = 0;
inc.addEventListener("click", () =>{
    count++;
    value.textContent = count;

});
dec.addEventListener("click",()=>{
    count--;
    value.textContent = count;
});

res.addEventListener("click",()=>{
    count=0;
    value.textContent = count;
});


const js = "JavaScript"
console.log(js);
console.log(js[0]);
console.log(js[js.length-1]);
console.log(js.length);
console.log(js.indexOf("S"));
console.log(js.lastIndexOf("a"));
console.log(js.toUpperCase());
console.log(js.toLowerCase());
console.log(js.slice(4,7));



console.log(js[3,7]);