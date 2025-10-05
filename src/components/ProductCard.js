import React from "react";
import { Card, Button } from "react-bootstrap";

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Card.Text>₹{product.price}</Card.Text>
        <div className="mb-2">
          <img
            src={`${product.imageUrl}?t=${new Date().getTime()}`} 
            alt={product.name}
            style={{ width: "100%", maxHeight: "200px", objectFit: "contain" }}
          />
        </div>
        <Button variant="primary" className="me-2" onClick={() => onEdit(product)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(product.id)}>
          Delete
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
