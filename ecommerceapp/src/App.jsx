
import React, { useState } from 'react'
import ProductList from './components/ProductList.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import products from './data/products.js'
import './App.css'

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="app-shell">
      {!selected ? (
        <ProductList products={products} onSelect={setSelected} />
      ) : (
        <ProductDetails product={selected} onBack={() => setSelected(null)} />
      )}
    </div>
  )
}
