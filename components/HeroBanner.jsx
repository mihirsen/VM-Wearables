import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import { urlFor } from '../lib/client';
import AnimateOnScroll from './AnimateOnScroll';

const ThreeHeroScene = dynamic(() => import('./ThreeHeroScene'), { ssr: false });

const HeroBanner = ({ heroBanner }) => {
  const productSlug = heroBanner?.product;

  return (
    <section className="hero-section">
      <div className="hero-content hero-animate-in">
        <span className="hero-badge shimmer">VM WEARABLES</span>
        <h1>
          Premium <span>Tech Wearables</span>
        </h1>
        <p className="hero-subtitle">
          Discover headphones, smartwatches, and audio gear — engineered for performance, designed for your lifestyle.
        </p>
        <p className="hero-desc">Crafted by Mihir Sen · Free shipping on orders over $50</p>
        <div className="hero-actions">
          {productSlug ? (
            <Link href={`/product/${productSlug}`}>
              <button type="button" className="btn-primary">Shop Featured</button>
            </Link>
          ) : (
            <Link href="/#products">
              <button type="button" className="btn-primary">Shop Now</button>
            </Link>
          )}
          <Link href="/#products">
            <button type="button" className="btn-secondary">Browse Collection</button>
          </Link>
        </div>
      </div>

      <AnimateOnScroll direction="right" delay={150}>
        <div className="hero-visual">
          <div className="hero-visual-wrap">
            <ThreeHeroScene />
            {heroBanner?.image && (
              <img
                src={urlFor(heroBanner.image)}
                alt="VM Wearables featured product"
                className="hero-product-image float-animation"
              />
            )}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

export default HeroBanner;
