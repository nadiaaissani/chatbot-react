import React from "react";

export default function Cart({ cart, setCart }) {
    const removeFromCart = (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="cart-sidebar">
            <h2>🛍️ Votre panier</h2>
            {cart.length === 0 ? (
                <p>Le panier est vide</p>
            ) : (
                <>
                    <ul>
                        {cart.map((item) => (
                            <li key={item.id}>
                                <div className="cart-item">
                                    <img src={item.image} alt={item.name} />
                                    <div>
                                        <strong>{item.name}</strong>
                                        <p>
                                            {item.qty} × {item.price}€ ={" "}
                                            <b>{(item.qty * item.price).toFixed(2)}€</b>
                                        </p>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)}>❌</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <hr />
                    <h3>Total : {total.toFixed(2)} €</h3>
                    <button className="checkout-btn">Commander</button>
                </>
            )}
        </div>
    );
}
