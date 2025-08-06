 console.log("Sri Anjaneyam");

// console.log("start");
// const msg = (name) => {
//     console.log("Hey",name);
    
// }
// msg("Chintu");
// console.log("end");
// msg("Kiran")


// // console.log("Start");
// // setInterval(() =>{
// //     console.log("Asynchronous");
    
// // },4000);
// // console.log("end");



// setTimeout(() => {
//     console.log("Chintu");
    
// },5000);


// setTimeout(() => msg("Kk"),6000);

// const b = document.getElementById("btn");
// b.style.backgroundColor="aqua";
// b.style.border="5px solid black";


// const h1 = document.getElementById("1");
// h1.textContent = "Kiran";
// // setTimeout(() =>{
// // h1.textContent="Heading - 1";

// // },4000);

 
// const h2 = document.getElementById("2");
//  h2.textContent = "Kumar";
// // setTimeout(() =>{
// // h2.textContent="Heading - 2";
// // },2000);



// const h3 = document.getElementById("3");
//  h3.textContent = "Chintu";
// // setTimeout(() =>{
// // h3.textContent="Heading - 3";
// },5000);

// b.addEventListener("click",()=>{
//     h2.style.color ="magenta";
// },"onclick()",);

// b.addEventListener("click",()=>{
//     h1.style.color ="red";
// },);
// b.addEventListener("click",()=>{
//     h3.style.color ="green";
// },);


// b.addEventListener("click", () => {
//     setTimeout(() =>{
        
//         h1.style.backgroundColor="red";
//         setTimeout(() =>{
        
//             h2.style.backgroundColor="blue";
//             setTimeout(() =>{
    
//                 h3.style.backgroundColor="green";
//             },4000);
//         },1000);
//     },2000);
// });


// function task1(callback){
//     setTimeout(() => {
//         console.log("Task-1 Completed");
        
//     },2000);
//     callback();
// }
// // task1()


// function task2(callback){
//     setTimeout(() => {
//         console.log("Task-2 Completed");
        
//     },3000);
//     callback();
// }
// // task2()


// function task3(callback){
//     setTimeout(() => {
//         console.log("Task-3 Completed");
        
//     },4000);
//     callback();
// }
// // task3()


// function task4(callback){
//     setTimeout(() => {
//         console.log("Task-4 Completed");
        
//     },5000);
//     callback();
// }

// // task4()
// // task1(() => task2(() => task3(() =>task4())));

// task1(() =>{
//     task2(() =>{
//         task3(() =>{
//             task4(() =>{
//                 console.log("All Completed");
                

//             })
//         })
//     })
// });

// const promise = new Promise((resolve,reject) =>{
//     // resolve("HEllo");
//     reject("Something Went Wrong...");
// });
// console.log(promise);


// const promise1 = new Promise((resolve,reject) => {
//     // let a = +prompt("Enter a value");
//     let a =2
    
//     if (a%2==0){
//         resolve("Success");
//     }
//     else{
//         reject("Failed");
//     }
// });
// console.log(promise1);


// promise1.then((response) => console.log(response));


// function task_1(){
//     return new Promise((resolve) =>{
//         setTimeout(() =>{
//             console.log("Task-1 Completed");
//             resolve()
//         },2000);
//     })
// } 
// // task_1().then((response) => console.log(response));

// function task_2(){
//     return new Promise((resolve) =>{
//         setTimeout(() =>{
//             console.log("Task-2 Completed");
//             resolve()
//         },3000);
//     })
// } 
// // task_2().then((response) => console.log(response));



// function task_3(){
//     return new Promise((resolve) =>{
//         setTimeout(() =>{
//             console.log("Task-3 Completed");
//             resolve()
//         },4000);
//     })
// } 
// // task_3().then((response) => console.log(response));

// function task_4(){
//     return new Promise((resolve) =>{
//         setTimeout(() =>{
//             console.log("Task-4 Completed");
//             resolve()
//         },5000);
//     })
// } 
// // task_4().then((response) => console.log(response));


// task_1()
// .then(task_2)
// .then(task_3)
// .then(task_4)
// .then(() => console.log("Completed:"));

