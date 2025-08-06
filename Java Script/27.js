// console.log("hello ");

// //conditional statements;
// let x=+prompt("Enetr x value:");
// if(x>0){
//     console.log("Positive Noumber");
    
// }
// else if(x==0){
//     console.log("Zero Number");
    

// }
// else{
//     console.log("Negative number");
    
// }
// let y=x>0?"positive":"negative";
// console.log(y);


// console.log("For loop");

// for(let i=0;i<=10;i++){
//     console.log(i);
    
// }

// console.log("While Loop");
// let i=+prompt("Enter i Value");
// let sum=0;
// let j=0;
// while(j<=i){
//    if(j%2==0){
//     sum=sum+j;
//    }
//     j++;
    
// }
// console.log(sum);


// console.log("Do while");

// let n=1;
// do{
//     console.log(n);
//     n++;
    
// }while(n<=10)



// console.log("even or odd");


// for(let i=0;i<=10;i++){
//     if(i%2==0){
//     console.log(i);
//     }

//     let y=i%2==0?"Even":"Odd";
//     console.log(y,i);
    
// }

// let n=+prompt("Enetr n value:");
// let sum=0;
// for(let j=0;j<=n;j++){
//     if(j%2==0){
//     sum=sum+j;
//     }
// }
// console.log("SUM =",sum);
// console.log("Break");
// let i=100;
// let sum=0;
// let j=0;
// while(j<=i){
//    if(j==50){
//     break;
//    }
//     sum=sum+j;
//     j++;
    
// }
// console.log(sum);


// console.log("continue");
// let a=15;
// let b=0;
// while(b<=a){
//    if(b==6){
//     continue;
  
    
//    }
//     console.log(b);
//     b++;
    
    
// }
// console.log(s);

function even(n){
    if(n%2==0){
        console.log("Even");
    }
    else{
        console.log("Odd");
        
    }
    
}
even(15);



function Arithmetic(a,b=2) {
    console.log(a+b);
    console.log(a-b);
    console.log(a*b);
    console.log(a/b);
    console.log(a%b);
}
Arithmetic(50,20);

function Greetings(){
    console.log("Hello Kiran! Good Afternoon");
    
}
Greetings()


const sub = function (k1,k2){
    return k1-k2;

}
const s=sub(20,10);
console.log(s);



const name=()=>console.log("Kiran");
name()

