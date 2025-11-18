import React from "react";

export default function ProductCard({ product, addToCart }) {
    return (
        <div className="card">
            <img src={product.image} alt={product.name} />
            <div className="card-body">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <p className="price">{product.price.toFixed(2)} €</p>
                <button className="btn" onClick={() => addToCart(product)}>Ajouter au panier</button>
            </div>
        </div>
    );
}
