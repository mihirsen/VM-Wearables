import React from 'react';
import Link from 'next/link';

import { urlFor } from '../lib/client';
import AnimateOnScroll from './AnimateOnScroll';

const FooterBanner = ({ footerBanner }) => {
  const productSlug = footerBanner?.product;
  const image = footerBanner?.image;

  return (
    <AnimateOnScroll>
      <section className="promo-section">
        <div className="promo-banner">
          <div className="promo-content">
            <span className="promo-discount">VM WEARABLES Exclusive</span>
            <h2>Upgrade Your Everyday Tech</h2>
            <h3>Up to 20% Off Selected Items</h3>
            <p>Premium headphones, speakers, and smartwatches — built for comfort and performance.</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px' }}>
              Limited time offer · While stocks last
            </p>
            {productSlug && (
              <div style={{ marginTop: '28px' }}>
                <Link href={`/product/${productSlug}`}>
                  <button type="button" className="btn-primary">Shop the Deal</button>
                </Link>
              </div>
            )}
          </div>
          {image && (
            <div className="promo-visual">
              <img src={urlFor(image)} alt="VM Wearables promotion" className="promo-image float-animation" />
            </div>
          )}
        </div>
      </section>
    </AnimateOnScroll>
  );
};

export default FooterBanner;
