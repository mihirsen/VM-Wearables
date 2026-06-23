import React, { useState } from 'react';
import Link from 'next/link';
import { AiOutlineShopping, AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

import { Cart } from './';
import { useStateContext } from '../context/StateContext';

const Navbar = () => {
  const { showCart, setShowCart, totalQuantities, cartPulse } = useStateContext();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar-container">
      <p className="logo">
        <Link href="/">
          <a className="logo-link">
            <span className="logo-mark">VM</span>
            WEARABLES
          </a>
        </Link>
      </p>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/#products" onClick={() => setMenuOpen(false)}>Shop</Link>
        <Link href="/#about" onClick={() => setMenuOpen(false)}>About</Link>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>

        <button
          type="button"
          className={`cart-icon ${cartPulse ? 'cart-pulse' : ''}`}
          onClick={() => setShowCart(true)}
          aria-label="Open cart"
        >
          <AiOutlineShopping />
          {totalQuantities > 0 && <span className="cart-item-qty">{totalQuantities}</span>}
        </button>
      </div>

      {showCart && <Cart />}
    </nav>
  );
};

export default Navbar;
