import { SHAPES } from '../assets/garmentShapes.js'

export default function Garment({ product }) {
  if (product.image) return <img className="photo" src={product.image} alt={product.name} />
  return (
    <svg className="garment" viewBox="0 0 200 350" role="img" aria-label={`Illustration of the ${product.name}`}>
      <path d="M100 38 V26 C100 18 114 18 112 8 C110 0 96 2 96 10 M100 38 L58 64 H142 Z" fill="none" stroke="#b99766" strokeWidth="3" />
      <path d={SHAPES[product.shape]} fill={product.color} />
      <path d="M90 150 C86 210 68 260 66 294 M112 150 C118 210 132 250 138 292" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="3" />
    </svg>
  )
}
