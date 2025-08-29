
import React from 'react'

function Stars({ rating }){
  const full = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <span className="rating">
      {'★'.repeat(full)}{'☆'.repeat(5-full)} <span style={{color:'#475569', fontWeight:600}}>({rating.toFixed(2)}/5)</span>
    </span>
  )
}

export default function ProductDetails({ product, onBack }){
  return (
    <section className="details">
      <button className="back" onClick={onBack}>← Back to Products</button>
      <div className="details-wrap">
        <img src={product.image} alt={product.name} />
        <div className="info">
          <h2>{product.name}</h2>
          <p className="brand">{product.brand}</p>
          <Stars rating={product.rating} />
          <p className="body">{product.description}</p>

          <div className="price-row">
            <span className="price">${product.price.toFixed(2)}</span>
            <span className="off-badge">-{product.discountPct}% OFF</span>
          </div>

          <h3>Product Details</h3>
          <div className="specs">
            <div className="spec"><strong>Category:</strong> {product.category}</div>
            <div className="spec"><strong>Stock:</strong> {product.stock} available</div>
            <div className="spec"><strong>SKU:</strong> {product.sku}</div>
            <div className="spec"><strong>Weight:</strong> {product.weight}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
