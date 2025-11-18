import React from "react";
import "../styles/herosection.css";

export default function HeroSection() {
    return (
        <section className="hero-wrapper">
            <h1 className="hero-title">Bienvenue chez Nebula</h1>
            <p className="hero-subtitle">
                Découvrez nos collections exclusives de produits artisanaux et tendances, sélectionnées rien que pour vous.
            </p>

            <div className="filters">
                <select>
                    <option>Catégorie</option>
                    <option>Mode</option>
                    <option>Maison</option>
                    <option>Accessoires</option>
                </select>
                <select>
                    <option>Marque</option>
                    <option>Nobela Original</option>
                    <option>Collaborations</option>
                </select>
                <select>
                    <option>Prix</option>
                    <option>Moins de 50€</option>
                    <option>50€ - 100€</option>
                    <option>Plus de 100€</option>
                </select>

                <button className="create-shop-btn">Explorer la boutique</button>
            </div>
        </section>
    );
}
