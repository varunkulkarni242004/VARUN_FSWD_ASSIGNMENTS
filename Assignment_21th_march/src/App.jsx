import { useState } from 'react'
import { products } from './data'
import ProductCard from './components/ProductCard'
import Filter from './components/Filter'

export default function App() {
  const [category, setCategory] = useState("")
  const [price, setPrice] = useState("")

  const filteredProducts = products.filter(p => {
    const categoryMatch = category ? p.category === category : true
    let priceMatch = true

    if (price === "low") priceMatch = p.price < 2000
    if (price === "mid") priceMatch = p.price >= 2000 && p.price <= 10000
    if (price === "high") priceMatch = p.price > 10000

    return categoryMatch && priceMatch
  })

  return (
    <div className="container">
      <h1>Product Listing</h1>
      <Filter setCategory={setCategory} setPrice={setPrice} />
      <div className="grid">
        {filteredProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}