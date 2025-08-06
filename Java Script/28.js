console.log("Hello Kiran");
//IIFE function
(function(){
    console.log("This is IIFE Function");
    
})
();


(function(a,b){
    // var a=10;
    console.log(a+b);
    
})
(10,20);

(function(name){
    console.log("Welcome ",name);
    
})
("Zoro");

const greetings = function(name,callbackFn){
    console.log("Hello",name);
    callbackFn();
    
};

const msg=()=>console.log("I am callback Function");

greetings("Chintu",msg)


const greeting = function(a,b,callbackFn){
    console.log("Addition",a+b);
    callbackFn();
    
};

const msd=()=>console.log("Addition callback Function");

greeting(10,20,msd)



const calc = function(a,b,callbackFn){
    console.log("Addition",a+b);
    console.log("Subtraction",a-b);
    console.log("Division",a/b);
    console.log("Modulus",a%b);
    console.log("Multiplication",a*b);
    callbackFn();
    
};
const ms=()=>console.log("Addition callback Function");
calc(20,10,ms);


const cal=function(a,b,callbackFn){
    return callbackFn(a,b);
};
   const add=(a,b)=> console.log("Addition",a+b);
   const sub=(a,b)=>console.log("Subtraction",a-b);
   const div=(a,b)=> console.log("Division",a/b);
   const mod=(a,b)=>console.log("Modulus",a%b);
   const mul=(a,b)=> console.log("Multiplication",a*b);

cal(10,30,add,ms)