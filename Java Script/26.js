// var country="India";
// var continent="Asia";
// var population=14000000;
// console.log("Country:",country,typeof country);
// console.log("Continent:",continent,typeof continent);
// console.log("Population:",population,typeof population);

// let isIsland="lakshadweep";
// console.log(country==isIsland);


// let language="Hindi";
// console.log(language,typeof language);

// const l="Telugu";
// console.log(l);
// console.log(typeof l);

// const k=19;
// console.log(k);
// console.log(typeof k);
// // k=20;
// // console.log(k);


// // console.log(10==10);
// // console.log(9==8);

// // console.log(10=="10");
// // console.log(10==="10");         
// // console.log(10===+"10");     
// console.log(true==="true");
// console.log(false=="false");
// console.log(true==1);
// console.log(false==0);
// console.log(false===0);
// console.log("25"==2+"5");
// console.log("25"+25);
// console.log("25"* 25);
// console.log(true==0);

// console.log("Inc & Dec");
// let x=10;
// console.log(x)
// x++;
// console.log(x);
// x--;
// console.log(x);
// x=x+5;
// console.log(x);
// x += 5;
// console.log(x);

// console.log("logical");

// console.log(true && true);
// console.log(true && false);
// console.log(false && true);
// console.log(true || false)
// console.log(20 && 4);
// //non zero  is true ,IN && if a is true it returns b value
// console.log(1||0);
// console.log(0||"");
// console.log(20 && "10"=="10");
// console.log("20" && "India");

// console.log(10 !== "10");
// console.log(10 != "10");
// console.log(10 != "10" != "Ki");



// const n = +prompt("Enter a number:");
// if(n>0){
//     console.log('GREATER THAN ZERO');
    
// }
// else{
//     console.log("LESS THAN ZERO");
    
// }




// const a = +prompt("Enter a number:");
// if(a>=18){
//     console.log('Eligible to vote');
    
// }
// else{
//     console.log("Not eligible");
    
// }


let x=+prompt("Enter the Number");
if(x%400==0 || x%100!=0 && x%4==0){
    console.log("Leap year");
}
else{
    console.log("Not leap year");
}