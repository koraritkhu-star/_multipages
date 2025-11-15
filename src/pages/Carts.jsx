import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import './carts.css';
import React from 'react';

function Carts({ carts, setCarts }) {

  // 🧹 ฟังก์ชันลบสินค้าออกจากตะกร้า
  const handleRemoveFromCart = (id) => {
    const updatedCarts = carts.filter((cart) => cart.id !== id);
    setCarts(updatedCarts);
  };

  return (
    <div className='carts-container'>
      <h2 className="text-center mb-4">🛒 My Cart</h2>

      {carts.length === 0 ? (
        <p className="text-center text-muted">No items in your cart.</p>
      ) : (
        <div className="carts-items-container">
          {carts.map((cart) => (
            <Card className="cart-card" key={cart.id}>
              <Card.Img variant="top" src={cart.thumbnailUrl} />
              <Card.Body>
                <Card.Title>{cart.title}</Card.Title>
                <Card.Text>
                  <b>${cart.price.toFixed(2)}</b>
                </Card.Text>
                <Button
                  variant="outline-danger"
                  onClick={() => handleRemoveFromCart(cart.id)}
                >
                  Remove from Cart
                </Button>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Carts;
