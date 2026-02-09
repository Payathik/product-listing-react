export default function ProductItem({ product, onDelete }) {
  return (
    <div className="list-group-item">
      <div className="d-flex justify-content-between align-items-start">
        <div className="me-3">
          <h5 className="mb-1">{product.name}</h5>
          <p className="mb-1 text-muted">{product.description}</p>
          <small>
            Price: ${Number(product.price).toFixed(2)} | Stock: {product.stock}
          </small>
        </div>

        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => onDelete(product.id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
