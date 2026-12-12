import { useState } from 'react'
import Hero from '../components/Hero.jsx'
import Products from '../components/Products.jsx'
import ProductModal from '../components/ProductModal.jsx'
import Reviews from '../components/Reviews.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  const [selected, setSelected] = useState(null)
  return (
    <>
      <Hero />
      <main>
        <Products onView={setSelected} />
        <Reviews />
        <Contact />
      </main>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
