
import React from 'react'

function clampText(text, limit=96){
  return text.length > limit ? text.slice(0, limit) + '…' : text
}

export default function ProductCard({ product, onSelect }){
  return (
    <article className="card">
      <img src={product.image} loading="lazy" alt={product.name} />
      <h3>{product.name}</h3>
      <p className="brand">{product.brand}</p>
      <p className="desc">{clampText(product.description)}</p>
      <div className="price-row">
        <span className="price">${product.price.toFixed(2)}</span>
        <span className="discount">-{product.discountPct}%</span>
      </div>
      <button onClick={() => onSelect(product)}>View Details</button>
    </article>
  )
}
