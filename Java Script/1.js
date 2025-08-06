// console.log("kiran Sri Anjaneyam ");


// const a = {};
// console.log(typeof a);

// const ele =  new Set();
// console.log(typeof ele );
// ele.add(10);
// ele.add(20);
// ele.add(30);
// ele.add(40);
// console.log(ele);
// ele.delete(30);
// console.log(ele);
// console.log(ele.has(20));
// console.log(ele.has(30));
// console.log(ele.size)
// console.log(ele.clear);


document.title = "DOM Operation";
document.body.style.backgroundColor ="rgb(17, 188, 154)";


const main = document.getElementById("main");
console.log(main);
main.style.backgroundColor="red";
main.style.textAlign="center";

const lang = document.getElementsByClassName("lang");
console.log(lang);
// lang[0].style.textAlign="center";
lang[lang.length-1].style.backgroundColor="green";
lang[1].style.backgroundColor="white";
for(const i of lang){
    // i.style.backgroundColor = "pink";
    i.style.textAlign = "center";
}

// lang.foreach((ele)) => {
//     textTransform = "uppercase";
// }
Array.from(lang).forEach((ele)=>{
    ele.style.textTransform = "uppercase"
});

const h4Element = document.getElementsByTagName("h4");
console.log(h4Element);
// h4Element[0].style.backgroundColor="burlywood";
for(const i of h4Element){
    i.style.backgroundColor="grey";
}
const ulElement = document.querySelector("ul");
console.log(ulElement);
ulElement.style.listStyle="none";








const population = [100,1200,300,400];
console.log(population);
let j;

for(let i=0;i<=population.length;i++){
    if(i>=1000){
        console.log("population is high");
        
    }
    else{
        console.log("Population is average or low");
        
    }
}


for(const i of population){
    console.log(i);
    if(i>=1000){
        console.log("Above");
        
    }
    else{
        console.log("Below");
        
    }
}
    const numbers = [10, 20, 30, 40];
    for (let i = 0; i < numbers.length; i++) {
        console.log(numbers[i]);
    }

    for(i in population){
        console.log(i);
        
    }