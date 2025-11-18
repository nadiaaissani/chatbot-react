import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ addToCart }) => {
    const products = [
        {
            id: "1",
            name: "Sneakers Nebula",
            description: "Baskets futuristes et confortables",
            price: 89.99,
            image: "/images/sneakers1.jpg",

        },
        {
            id: "2",
            name: "T-shirt Galaxy",
            description: "Coton doux de haute qualité",
            price: 89.99,
            image: "/images/Tshirt1.jpg",
        },
        {
            id: "3",
            name: "Sac à dos Orion",
            description: "Solide, léger et élégant",
            price: 59.99,
            image: "/images/Bag.jpg",
        },
        {
            id: "4",
            name: "Montre Pulsar",
            description: "Précision et design moderne",
            price: 149.99,
            image: "/images/Watch1.jpg",
        },
        {
            id: "1",
            name: "Sneakers Nebula",
            description: "Baskets futuristes et confortables",
            price: 89.99,
            image: "/images/sneakers1.jpg",

        },
        {
            id: "2",
            name: "T-shirt Galaxy",
            description: "Coton doux de haute qualité",
            price: 89.99,
            image: "/images/Tshirt1.jpg",
        },
        {
            id: "3",
            name: "Sac à dos Orion",
            description: "Solide, léger et élégant",
            price: 59.99,
            image: "/images/Bag.jpg",
        },
        {
            id: "4",
            name: "Montre Pulsar",
            description: "Précision et design moderne",
            price: 149.99,
            image: "/images/Watch1.jpg",
        },



    ]
    return (
        <section className='product-grid'>
            {products.map((p) => (
                <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
        </section>
    );
};

export default ProductList;