import { REVIEWS } from '../data/data.js'
import Stars from './Stars.jsx'

export default function Reviews() {
  const average = (REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length).toFixed(1)
  return (
    <section id="reviews" className="section reviews">
      <h2>Worn and loved</h2>
      <p className="lead">{average} out of 5 from {REVIEWS.length} reviews</p>
      <div className="quotes">
        {REVIEWS.map((r) => (
          <figure key={r.name}>
            <Stars rating={r.rating} />
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name} on the {r.piece}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
