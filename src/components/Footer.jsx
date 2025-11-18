import React from "react";
import "../styles/footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Section À propos */}
                <div className="footer-about animate">
                    <h3>Boutique Nebula</h3>
                    <p>
                        Découvrez nos produits exclusifs et profitez des meilleures offres
                        pour votre boutique en ligne.
                    </p>
                </div>

                {/* Liens rapides */}
                <div className="footer-links animate">
                    <h4>Liens rapides</h4>
                    <ul>
                        <li><a href="#">Accueil</a></li>
                        <li><a href="#">Produits</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-contact animate">
                    <h4>Contact</h4>
                    <p>Email: support@nebula.com</p>
                    <p>Téléphone: +33 6 12 34 56 78</p>
                    <div className="social-icons">
                        <a href="#" className="social-icon">🌐</a>
                        <a href="#" className="social-icon">🐦</a>
                        <a href="#" className="social-icon">📸</a>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="footer-newsletter animate">
                    <h4>Newsletter</h4>
                    <p>Recevez nos offres et nouveautés</p>
                    <form>
                        <input type="email" placeholder="Votre email" />
                        <button type="submit">S’inscrire</button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom animate">
                <p>© 2025 Boutique Nebula. Tous droits réservés.</p>
            </div>
        </footer>
    );
}
