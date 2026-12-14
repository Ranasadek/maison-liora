// Edit your brand details, products and reviews here.
export const BRAND = {
  name: 'Maison Liora',
   whatsapp: '201018413535', // your number: country code + number, digits only
  email: 'hello@maisonliora.example',
  phone: '+20 101 841 3535',
  address: 'Your studio address',
  hours: 'Saturday to Thursday, 11am to 8pm',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com/' },
    { label: 'TikTok', url: 'https://tiktok.com/' },
    { label: 'Pinterest', url: 'https://pinterest.com/' },
  ],
}

export const waLink = (text) =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`

// To use a photo, add image: '/photos/name.jpg' to a product.
export const PRODUCTS = [
  { id: 1, name: 'Celeste slip dress', price: 189, shape: 'slip', color: '#d99aa5', fabric: 'Bias-cut satin that skims the body and moves when you do.' },
  { id: 2, name: 'Odette wrap blouse', price: 120, shape: 'blouse', color: '#f3e3d7', fabric: 'Soft georgette with full sleeves and a tie at the waist.' },
  { id: 3, name: 'Margaux midi skirt', price: 145, shape: 'skirt', color: '#7a2e4a', fabric: 'A fluid A-line with a smooth, high waistband.' },
  { id: 4, name: 'Vivienne evening gown', price: 320, shape: 'gown', color: '#2f4a46', fabric: 'Floor length, with a fitted bodice and sweeping hem.' },
]
export const SIZES = ['XS', 'S', 'M', 'L', 'XL']

// Sample reviews: replace with real ones before launch.
export const REVIEWS = [
  { name: 'Nour A.', rating: 5, piece: 'Celeste slip dress', text: 'I wore it to my sister’s engagement and felt like the best version of myself.' },
  { name: 'Sofia M.', rating: 5, piece: 'Odette wrap blouse', text: 'The sleeves are a dream. It looks special with jeans.' },
  { name: 'Lina K.', rating: 4, piece: 'Margaux midi skirt', text: 'Beautiful drape. I sized down and it fits perfectly.' },
]
