import { BRAND } from '../data/data.js'
import silk from '../assets/silk.svg'
import Navbar from './Navbar.jsx'
import Garment from './Garment.jsx'
import { scrollToId } from '../utils/scroll.js'

export default function Hero() {
  return (
    <header className="hero">
      {/* For a photo background, set background-image on .hero in styles.css */}
      <img className="silk" src={silk} alt="" />
      <Navbar />
      <div className="hero-copy">
        <h1>{BRAND.name}</h1>
        <p>Dressed for the moment you’ll remember.</p>
        <button className="btn light" onClick={() => scrollToId('collection')}>Shop now</button>
      </div>
      <div className="hero-art">
        <Garment product={{ name: 'Liora gown', shape: 'gown', color: '#eab9bd' }} />
      </div>
    </header>
  )
}
