import React, { useState } from 'react';
import "../styles/header.css";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false); // état du menu mobile

    return (
        <header className='navbar'>
            <div className="logo">
                <a href="#">Boutique <span>Nebula</span></a>
            </div>

            {/* Hamburger pour mobile */}
            <div
                className="hamburger"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                ☰
            </div>

            {/* Menu de navigation */}
            <nav className={`nav-links ${menuOpen ? 'show' : ''}`}>
                <a href="#">Plateforme</a>
                <a href="#">Ecommerce template</a>
                <a href="#">Tools</a>
                <a href="#">Services</a>
                <a href="#">Create a shop</a>
                <a href="#">Blog</a>
                <a href="#">Submit</a>
            </nav>
        </header>
    );
};

export default Header;
