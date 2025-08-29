
import React from 'react'
import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onSelect }){
  return (
    <section className="catalog">
      <h1>Product Catalog</h1>
      <p className="lead">Discover amazing products</p>
      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}
