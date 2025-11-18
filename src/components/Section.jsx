// src/components/Section.js
import React from "react";
import "../styles/section.css";

export default function Section() {
    return (
        <div className="section-wrapper">
            <div className="section-content">
                <div className="section-info">
                    <span className="icon">🛒</span>
                    <p>Découvrez nos produits exclusifs et profitez des meilleures offres !</p>
                </div>
                <button className="section-btn">Se connecter</button>
            </div>
        </div>
    );
}
