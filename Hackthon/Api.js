 const p = document.querySelector(".product-card");

 const productApi = async() =>{
     const response =  await fetch("https://fakestoreapi.com/products");  const pdata  = await response.json();
     pdata.forEach((element) =>{
         const d = document.createElement("div");
         d.innerHTML=`
         <img src="${element.image}" alt="${product.title}" width="100">
        <div>${element.title}</div>        
        <div>$${element.price.toFixed(2)}</div>       
         <div>${element.category}</div>        
         <div>${element.rating.rate} ⭐ (${product.rating.count} reviews)</div>
         <div>${element.description}</div>
      <hr>
    `;
      p.appendChild(d);
     });
    
};
productApi();