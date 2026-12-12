import { PRODUCTS } from '../data/data.js'
import ProductCard from './ProductCard.jsx'

export default function Products({ onView }) {
  return (
    <section id="collection" className="section">
      <h2>The collection</h2>
      <p className="lead">Four pieces made to be worn often and remembered.</p>
      <div className="rail">
        {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} onView={onView} />)}
      </div>
    </section>
  )
}
