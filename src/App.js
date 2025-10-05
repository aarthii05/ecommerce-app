import React, { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const refreshProducts = () => setRefresh(!refresh);
  const clearSelection = () => setSelectedProduct(null);

  return (
    <div className="container">
      <h1 className="text-center mt-3">E-commerce Store</h1>
      <ProductForm 
        selectedProduct={selectedProduct} 
        refreshProducts={refreshProducts} 
        clearSelection={clearSelection} 
      />
      <ProductList refreshFlag={refresh} onEdit={setSelectedProduct} />
    </div>
  );
}

export default App;
