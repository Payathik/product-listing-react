import React from 'react'
import ProductItem from './ProductItem'

export default function ProductList({ items, onDelete }) {
  if (!items || items.length === 0) {
    return (
      <div>
        <h2 className="h5 mb-3">Products</h2>
        <div className="alert alert-info">No products available.</div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="h5 mb-3">Products</h2>

      <div className="list-group">
        {items.map((p) => (
          <ProductItem
            key={p.id}
            product={p}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}
