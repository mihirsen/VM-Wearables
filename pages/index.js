import React from 'react';

import { client } from '../lib/client';
import { Product, FooterBanner, HeroBanner } from '../components';
import AnimateOnScroll from '../components/AnimateOnScroll';

const stats = [
  { value: '50+', label: 'Premium Products' },
  { value: '12K+', label: 'Happy Customers' },
  { value: '4.9', label: 'Average Rating' },
  { value: '24/7', label: 'Support' },
];

const Home = ({ products, bannerData }) => (
  <>
    <HeroBanner heroBanner={bannerData.length && bannerData[0]} />

    <section className="stats-grid" id="about">
      {stats.map((stat, i) => (
        <AnimateOnScroll key={stat.label} delay={i * 100}>
          <div className="stat-card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        </AnimateOnScroll>
      ))}
    </section>

    <section className="products-section" id="products">
      <AnimateOnScroll>
        <div className="section-header">
          <span className="section-label">VM WEARABLES</span>
          <h2>Best Seller Products</h2>
          <p>Premium wearables crafted for comfort, performance, and everyday style.</p>
        </div>
      </AnimateOnScroll>

      <div className="products-grid">
        {products?.map((product, i) => (
          <Product key={product._id} product={product} tag={i < 2 ? 'Bestseller' : null} index={i} />
        ))}
      </div>
    </section>

    <FooterBanner footerBanner={bannerData && bannerData[0]} />
  </>
);

export const getServerSideProps = async () => {
  const query = '*[_type == "product"]';
  const products = await client.fetch(query);

  const bannerQuery = '*[_type == "banner"]';
  const bannerData = await client.fetch(bannerQuery);

  return {
    props: { products, bannerData },
  };
};

export default Home;
