import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Userss = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProduct(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <h1 style={{ color: "green", fontSize: "60px" }}>Loading......</h1>
    );
  }

  return (
    <div className="product-card">
      <ul>
        {product.map((item) => (
          <li key={item.id}>
            <img src={item.image} alt={item.title} />
            <h1>{item.title}</h1>
            <p>${item.price}</p>
            <Link to={`/products/${item.id}`}>View Product</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Userss;
