import React from 'react';
import Link from 'next/link';
import { AiOutlinePlus } from 'react-icons/ai';

import { urlFor } from '../lib/client';
import { useStateContext } from '../context/StateContext';
import AnimateOnScroll from './AnimateOnScroll';

const Product = ({ product, tag, index = 0 }) => {
  const { name, slug, price, image } = product;
  const { onAdd } = useStateContext();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAdd(product, 1);
  };

  return (
    <AnimateOnScroll delay={index * 90}>
      <article className="product-card">
        <Link href={`/product/${slug.current}`}>
          <a className="product-card-link">
            {tag && <span className="product-tag">{tag}</span>}
            <div className="product-image-wrap">
              <img src={urlFor(image && image[0])} alt={name} className="product-image" />
            </div>
            <div className="product-info">
              <p className="product-name">{name}</p>
              <p className="product-price">${price}</p>
            </div>
          </a>
        </Link>
        <button type="button" className="quick-add-btn" onClick={handleQuickAdd} aria-label={`Add ${name} to cart`}>
          <AiOutlinePlus /> Add to Cart
        </button>
      </article>
    </AnimateOnScroll>
  );
};

export default Product;
