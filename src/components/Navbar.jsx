import { BRAND } from '../data/data.js'
import { scrollToId } from '../utils/scroll.js'

const LINKS = ['collection', 'reviews', 'contact']

export default function Navbar() {
  return (
    <nav aria-label="Main">
      <span className="mark">{BRAND.name}</span>
      <div>
        {LINKS.map((id) => (
          <button key={id} onClick={() => scrollToId(id)}>{id[0].toUpperCase() + id.slice(1)}</button>
        ))}
      </div>
    </nav>
  )
}
