import HeroBanner from "./components/HeroBanner"
import Image from "next/image"

const bestSellers = [
  { id: 1, name: "Premium Whiskey", price: 59.99, image: "/placeholder.svg?height=300&width=300" },
  { id: 2, name: "Craft Gin", price: 39.99, image: "/placeholder.svg?height=300&width=300" },
  { id: 3, name: "Aged Rum", price: 49.99, image: "/placeholder.svg?height=300&width=300" },
  { id: 4, name: "Vodka", price: 29.99, image: "/placeholder.svg?height=300&width=300" },
]

export default function Home() {
  return (
    <div className="space-y-12 -mx-4">
      <HeroBanner />

      {/* Removed Welcome section */}

      <section className="relative bg-cream-50 p-8 rounded-lg shadow-lg mt-12 mx-4">
        <h3 className="text-2xl font-serif font-bold mb-6 text-mahogany-900">Best Sellers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product) => (
            <div key={product.id} className="text-center">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={200}
                height={200}
                className="mx-auto mb-4 rounded-lg shadow-md"
              />
              <h4 className="text-xl font-serif font-bold text-mahogany-900">{product.name}</h4>
              <p className="text-gold-700">${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mx-4">
        <div className="text-center bg-cream-50 p-6 rounded-lg shadow-lg">
          <Image
            src="/placeholder.svg?height=200&width=200"
            alt="Featured Product 1"
            width={200}
            height={200}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="text-xl font-serif font-bold text-mahogany-900">Premium Whiskey</h3>
          <p className="text-mahogany-700">Smooth and rich flavors</p>
        </div>
        <div className="text-center bg-cream-50 p-6 rounded-lg shadow-lg">
          <Image
            src="/placeholder.svg?height=200&width=200"
            alt="Featured Product 2"
            width={200}
            height={200}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="text-xl font-serif font-bold text-mahogany-900">Craft Gin</h3>
          <p className="text-mahogany-700">Unique botanical blends</p>
        </div>
        <div className="text-center bg-cream-50 p-6 rounded-lg shadow-lg">
          <Image
            src="/placeholder.svg?height=200&width=200"
            alt="Featured Product 3"
            width={200}
            height={200}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="text-xl font-serif font-bold text-mahogany-900">Aged Rum</h3>
          <p className="text-mahogany-700">Caribbean's finest</p>
        </div>
      </section>
    </div>
  )
}

