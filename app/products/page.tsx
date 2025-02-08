import Image from "next/image"

const products = [
  { id: 1, name: "Premium Whiskey", price: 59.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 2, name: "Craft Gin", price: 39.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 3, name: "Aged Rum", price: 49.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 4, name: "Vodka", price: 29.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 5, name: "Tequila", price: 44.99, image: "/placeholder.svg?height=150&width=150" },
  { id: 6, name: "Cognac", price: 69.99, image: "/placeholder.svg?height=150&width=150" },
]

export default function Products() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow-md">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              width={150}
              height={150}
              className="mx-auto mb-4"
            />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

