import Card from "react-bootstrap/Card";

function ProductCard({ product }) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={product.thumbnail} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>category:{product.category}</Card.Text>

        <Card.Text>price:${product.price}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
