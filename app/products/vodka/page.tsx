import ProductList from "../../components/ProductList"

const vodkaProducts = [
  { id: 1, name: "Premium Vodka", price: 29.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 2, name: "Flavored Vodka", price: 24.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 3, name: "Craft Vodka", price: 34.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 4, name: "Imported Vodka", price: 39.99, image: "/placeholder.svg?height=150&width=150" },
]

export default function VodkaPage() {
  return <ProductList products={vodkaProducts} category="Vodka" />
}

