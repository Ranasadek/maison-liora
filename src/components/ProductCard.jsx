import Garment from './Garment.jsx'

export default function ProductCard({ product, onView }) {
  return (
    <article className="card">
      <div className="hang"><Garment product={product} /></div>
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button className="btn" onClick={() => onView(product)} aria-label={`View details of ${product.name}`}>View details</button>
    </article>
  )
}
