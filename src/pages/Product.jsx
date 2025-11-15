import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./product.css";

function Product({ product, carts, setCarts }) {
  const handleAddToCart = (item) => {
    const existingItem = carts.find((cart) => cart.id === item.id);
    if (!existingItem) {
      setCarts([...carts, { ...item, quantity: 1 }]);
    }
  };

  return (
    <div className="products-container">
      <div className="products-items-container">
        {product.map((product) => {
          const isAdded = carts.find((cart) => cart.id === product.id);
          
          return (
            <Card className="product-card" key={product.id}>
              <Card.Img variant="top" src={product.thumbnailUrl} />
              {/* ลบ div สีดำออก */}
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>
                  <b>${product.price.toFixed(2)}</b>
                </Card.Text>
                {isAdded ? (
                  <span className="badge bg-danger">Added</span>
                ) : (
                  <Button
                    variant="outline-primary"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                )}
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default Product;