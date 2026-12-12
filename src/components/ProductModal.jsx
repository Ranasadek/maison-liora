import { useEffect, useRef, useState } from 'react'
import { SIZES, waLink } from '../data/data.js'
import Garment from './Garment.jsx'

export default function ProductModal({ product, onClose }) {
  const ref = useRef(null)
  const [size, setSize] = useState('')
  useEffect(() => { if (!ref.current.open) ref.current.showModal() }, [])
  const message = `Hello, I’d like to order the ${product.name}${size && ` in size ${size}`}.`
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="modal-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="modal">
        <div className="modal-art"><Garment product={product} /></div>
        <div>
          <h3 id="modal-title">{product.name}</h3>
          <p className="price">${product.price}</p>
          <p>{product.fabric}</p>
          <div className="sizes" role="group" aria-label="Choose a size">
            {SIZES.map((s) => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}
          </div>
          <a className="btn" href={waLink(message)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          <button className="close" onClick={() => ref.current.close()}>Close</button>
        </div>
      </div>
    </dialog>
  )
}
