console.log("H A N U M A N 🙌");
//https://v2.jokeapi.dev/joke/Programming
//https://fakestoreapi.com/products
//https://jsonplaceholder.typicode.com/posts/1/comments


// const jokeApi = () => {
//     fetch("https://v2.jokeapi.dev/joke/Programming")
//     .then((response) => response.json())
//     .then((data) => console.log(data));
    
// };
// jokeApi()

const jokeApi1 = async() =>{
    const res = await fetch("https://v2.jokeapi.dev/joke/Programming");
    // console.log(res);
    const data = await res.json();
    joke.textContent = data.joke || data.setup;
    console.log(data);
    

}
// jokeApi1();


const joke = document.getElementById("ki");
const btn = document.querySelector(".btn");
btn.addEventListener("click",jokeApi1);

const tbd = document.querySelector(".t-body");
const tableApi = async() =>{
    const resp = await fetch("https://jsonplaceholder.typicode.com/posts/1/comments");
    // console.log(response);
    const data = await resp.json();
    console.log(data);
    data.forEach((element) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
        <td>${element.id}</td>
        <td>${element.name}</td>
        <td>${element.email}</td>
        <td>${element.body}</td>
        
        `;
        tbd.appendChild(tr);
        
    });
    
}
tableApi();


// const p = document.querySelector(".product-card");

// const productApi = async() =>{
//     const response =  await fetch("https://fakestoreapi.com/products");
//     const pdata  = await response.json();
//     pdata.forEach((element) =>{
//         const d = document.createElement("div");
//         d.innerHTML=`
//         <img src="${element.image}" alt="${product.title}" width="100">
//         <div>${element.title}</div>
//         <div>$${element.price.toFixed(2)}</div>
//         <div>${element.category}</div>
//         <div>${element.rating.rate} ⭐ (${product.rating.count} reviews)</div>
//         <div>${element.description}</div>
//         <hr>
//       `;
//       p.appendChild(d);
//     });
    
// };
// productApi();










const p = document.querySelector(".product-card");

    const productApi = async () => {
        const response = await fetch("https://fakestoreapi.com/products");
        const pdata = await response.json();

        pdata.forEach((element) => {
          const d = document.createElement("div");
          d.innerHTML = `
            <img src="${element.image}" alt="${element.title}" width="100">
            <div> ${element.title}</div>
            <div> $${element.price.toFixed(2)}</div>
            <div> ${element.category}</div>
            <div> ${element.rating.rate} ⭐ (${element.rating.count} reviews)</div>
            <div> ${element.description}</div>
            <hr>
          `;
          p.appendChild(d);
        });
      
    };

   productApi(); 
 
