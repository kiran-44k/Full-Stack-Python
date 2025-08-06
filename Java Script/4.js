// // Destructuring....
// let num = [10,20,30,40]
// const a = num[0];
// const b = num[1];
// const c = num[2];
// const d = num[num.length-1];
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);


// const [k,l,m,n] = num;
// console.log(k);
// console.log(l);
// console.log(m);
// console.log(n);
 
// const [p, ,r, ] = num;
// console.log(p);
// // console.log(l);
// console.log(r);
// // console.log(n);
 


// const array = ["Html","Css","Js"];

// const [q,s,t] = array;
// console.log(q);
// console.log(s);
// console.log(t);

// let  [x, ,z] = array;
// console.log(x);
// console.log(z);


// let temp = x;
// x = z;
// z = temp;
// console.log(x);
// console.log(z);
// let x1 = 20;
// let x2 = 40;
// console.log("x1:",x1);
// console.log("x2:",x2);

// [x1,x2] = [x2,x1];
// console.log("x1:",x1);
// console.log("x2:",x2);


// let lang = ["html","css",["js","python"]];
// let [ht, , l1] = lang;
// console.log(ht);
// console.log(l1);
// let [l2,l3] = l1;
// console.log(l2);
// console.log(l3);


// let clg = ["CSE","ECE",["EEE","IT","Aero"],"AI"]
// console.log(clg.length);


// let [k1, ,[,k2],k3] = clg;
// console.log(k1);
// console.log(k2);
// console.log(k3);

//  const student = {
//     FirstName : "Kiran",
//     MiddleName : "Kumar",
//     LastName : "Dubak",
//     Age : 20,
//     IsMarried : false,
//     Job : false,
//     Hobbies(){
//         console.log("Hobbies");
        
//         console.log("Reading");
//         console.log("Listening");
//         console.log("Watching Movies");   
//     },
//     Month : "July",

// }

// console.log(student);

// const {FirstName,IsMarried} = student;
// console.log(FirstName);
// console.log(IsMarried);
// console.log(student.Hobbies());

// const {LastName:surname,FirstName:name,MiddleName:mname,IsMarried:status} = student;
// console.log(surname,name,mname,status);
// console.log(student.FirstName);
// console.log(FirstName);


// console.log("arrow");
// const fullName = ( )=> {
//     console.log(student.FirstName + student["MiddleName"]);
// }
// fullName();

// console.log("Student");
// const studentName = ({FirstName,LastName,Job})=> {
//     // console.log(student.FirstName + student["MiddleName"]);
//     console.log(LastName+FirstName,Job);

// };
// studentName(student);

// const checkStatus = ({IsMarried}) => {
//     if(IsMarried){
//         console.log("married");
//     }
//     else{
//         console.log("Single");
        
//     }
// };
// checkStatus(student);

// let n1=5;
// for(let i=0; ;){
//     if(i<=n1){
//         console.log(i);
//         i++;
        
//     }
//     else{
//         break;
//     }
// }


//spread operator(...)

const n1 = [10,20];
console.log("N1 Elements :",n1);

const n2 = ["chintu",true];
console.log("n2 Elements :",n2);

const newN1 = [...n1];
console.log("Elements copied from n1:",newN1);
const newN2 = [...n1,...n2];
console.log(newN2);
const n = [...n1,...n2,...newN1,...newN2];
console.log(n);

const dis = (m,n,i) =>{
        console.log(m,n,i);
}
dis(...n)
const disp = () =>{
        console.log(n);
}
disp();

const emp = {
    FirstName : "Kiran Kumar",
    LastName : "Dubak",
    Study :"CSE",
    Details(){
        console.log(this.FirstName);
        console.log(this.LastName);        
    }
}
const a = emp;
console.log(a);
const b = emp.Details();
console.log(b);
console.log(emp.Study);


const stud = {...emp};
console.log(stud);

const lang = ["Python","Js","Java","C++"];
console.log(lang);
const [py,j,...c] = lang;
console.log(py);
console.log(j);
console.log(c);






