import React, { useState } from 'react';
import { AiOutlineMinus, AiOutlinePlus, AiFillStar, AiOutlineStar } from 'react-icons/ai';

import { client, urlFor } from '../../lib/client';
import { Product } from '../../components';
import AnimateOnScroll from '../../components/AnimateOnScroll';
import { useStateContext } from '../../context/StateContext';

const ProductDetails = ({ product, products }) => {
  const { image, name, details, price } = product;
  const [index, setIndex] = useState(0);
  const { decQty, incQty, qty, setQtyValue, onAdd, setShowCart } = useStateContext();

  const relatedProducts = products.filter((item) => item._id !== product._id);

  const handleBuyNow = () => {
    onAdd(product, qty);
    setShowCart(true);
  };

  return (
    <section className="product-detail-section">
      <div className="product-detail-grid">
        <AnimateOnScroll direction="left">
          <div className="gallery-grid">
            <div className="main-image-wrap">
              <img src={urlFor(image && image[index])} alt={name} className="product-detail-image" />
            </div>
            <div className="thumbnail-grid">
              {image?.map((item, i) => (
                <img
                  key={i}
                  src={urlFor(item)}
                  alt={`${name} view ${i + 1}`}
                  className={i === index ? 'small-image selected-image' : 'small-image'}
                  onMouseEnter={() => setIndex(i)}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll direction="right" delay={120}>
          <div className="product-detail-desc">
            <span className="detail-label">VM WEARABLES</span>
            <h1>{name}</h1>
            <div className="reviews">
              <div>
                <AiFillStar /><AiFillStar /><AiFillStar /><AiFillStar /><AiOutlineStar />
              </div>
              <p>(20 reviews)</p>
            </div>
            <p className="detail-label">Details</p>
            <p>{details}</p>
            <p className="price">${price}</p>
            <div className="quantity">
              <h3>Quantity</h3>
              <div className="quantity-controls">
                <p className="quantity-desc">
                  <span className="minus" onClick={decQty}><AiOutlineMinus /></span>
                  <input
                    type="number"
                    min="1"
                    value={qty}
                    onChange={(e) => setQtyValue(e.target.value)}
                    className="qty-input"
                    aria-label="Quantity"
                  />
                  <span className="plus" onClick={incQty}><AiOutlinePlus /></span>
                </p>
              </div>
            </div>
            <div className="buttons">
              <button type="button" className="add-to-cart" onClick={() => onAdd(product, qty)}>
                Add {qty} to Cart
              </button>
              <button type="button" className="buy-now" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-section">
          <AnimateOnScroll>
            <div className="section-header">
              <span className="section-label">VM WEARABLES</span>
              <h2>Related Products</h2>
            </div>
          </AnimateOnScroll>
          <div className="related-grid">
            {relatedProducts.map((item, i) => (
              <Product key={item._id} product={item} index={i} />
            ))}
          </div>
        </section>
      )}
    </section>
  );
};

export const getStaticPaths = async () => {
  const query = `*[_type == "product"] {
    slug { current }
  }`;

  const products = await client.fetch(query);

  const paths = products.map((product) => ({
    params: { slug: product.slug.current },
  }));

  return { paths, fallback: 'blocking' };
};

export const getStaticProps = async ({ params: { slug } }) => {
  const query = `*[_type == "product" && slug.current == '${slug}'][0]`;
  const productsQuery = '*[_type == "product"]';

  const product = await client.fetch(query);
  const products = await client.fetch(productsQuery);

  return { props: { products, product } };
};

export default ProductDetails;
