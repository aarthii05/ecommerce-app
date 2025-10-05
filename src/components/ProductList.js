import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

function ProductList({ refreshFlag, onEdit }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, [refreshFlag]);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/products/${id}`)
      .then(() => setProducts(products.filter(p => p.id !== id)))
      .catch(err => console.error(err));
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4" key={product.id}>
            <ProductCard product={product} onEdit={onEdit} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
