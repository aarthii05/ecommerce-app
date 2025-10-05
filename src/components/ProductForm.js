import React, { useState, useEffect } from "react";
import axios from "axios";

function ProductForm({ selectedProduct, refreshProducts, clearSelection }) {
  const defaultImage = "https://upload.wikimedia.org/wikipedia/commons/6/6a/Laptop_example.png";

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState(defaultImage);

  // Load selected product into form
  useEffect(() => {
    if (selectedProduct) {
      setName(selectedProduct.name);
      setDescription(selectedProduct.description);
      setPrice(selectedProduct.price);
      setImageUrl(selectedProduct.imageUrl || defaultImage);
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setImageUrl(defaultImage);
    }
  }, [selectedProduct]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = { name, description, price, imageUrl };

    try {
      if (selectedProduct) {
        await axios.put(`http://localhost:8080/products/${selectedProduct.id}`, productData);
      } else {
        await axios.post("http://localhost:8080/products", productData);
      }
      refreshProducts();
      clearSelection();
    } catch (err) {
      console.error("Error saving product:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="m-3">
      <div className="mb-2">
        <label>Product Name</label>
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <label>Description</label>
        <input
          type="text"
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <label>Price</label>
        <input
          type="number"
          className="form-control"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>
      <div className="mb-2">
        <label>Image URL</label>
        <input
          type="text"
          className="form-control"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-success">
        {selectedProduct ? "Update" : "Add"} Product
      </button>
    </form>
  );
}

export default ProductForm;
