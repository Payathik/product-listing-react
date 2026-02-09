import React, { useState } from 'react'

export default function ProductForm({ onSubmit }) {
  const [model, setModel] = useState({
    name: '',
    price: '',
    stock: '',
    description: '',
  })

  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setModel((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const nextErrors = {}

    if (!model.name.trim()) nextErrors.name = 'Product name is required.'
    if (!model.price.toString().trim()) nextErrors.price = 'Price is required.'
    if (!model.stock.toString().trim()) nextErrors.stock = 'Stock is required.'
    if (!model.description.trim()) nextErrors.description = 'Description is required.'

    if (!nextErrors.price) {
      const priceStr = model.price.toString().trim()
      const priceRegex = /^\d+(\.\d{1,2})?$/
      if (!priceRegex.test(priceStr) || Number(priceStr) < 0) {
        nextErrors.price = 'Price must be a number >= 0 with up to 2 decimals (e.g., 12.34).'
      }
    }

    if (!nextErrors.stock) {
      const stockStr = model.stock.toString().trim()
      const stockRegex = /^\d+$/
      if (!stockRegex.test(stockStr)) {
        nextErrors.stock = 'Stock must be a non-negative integer.'
      }
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()

    console.log('Submitting:', model)

    if (!validate()) return

    onSubmit({
      name: model.name.trim(),
      price: Number(model.price),
      stock: Number(model.stock),
      description: model.description.trim(),
    })

    setModel({ name: '', price: '', stock: '', description: '' })
    setErrors({})
  }

  return (
    <form className="row g-3" onSubmit={handleSubmit} noValidate>
      <div className="col-md-6">
        <label className="form-label">Product Name</label>
        <input
          className={`form-control ${errors.name ? 'is-invalid' : ''}`}
          name="name"
          value={model.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback d-block">{errors.name}</div>}
      </div>

      <div className="col-md-3">
        <label className="form-label">Price</label>
        <input
          className={`form-control ${errors.price ? 'is-invalid' : ''}`}
          name="price"
          value={model.price}
          onChange={handleChange}
        />
        {errors.price && <div className="invalid-feedback d-block">{errors.price}</div>}
        <div className="form-text">Format: 12.34</div>
      </div>

      <div className="col-md-3">
        <label className="form-label">Stock</label>
        <input
          className={`form-control ${errors.stock ? 'is-invalid' : ''}`}
          name="stock"
          value={model.stock}
          onChange={handleChange}
        />
        {errors.stock && <div className="invalid-feedback d-block">{errors.stock}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Description</label>
        <textarea
          className={`form-control ${errors.description ? 'is-invalid' : ''}`}
          rows="3"
          name="description"
          value={model.description}
          onChange={handleChange}
        />
        {errors.description && (
          <div className="invalid-feedback d-block">{errors.description}</div>
        )}
      </div>

      <div className="col-12 d-flex gap-2">
        <button className="btn btn-primary" type="submit">
          Save Product
        </button>
      </div>
    </form>
  )
}
