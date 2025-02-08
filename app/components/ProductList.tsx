import Image from "next/image";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface ProductListProps {
  products: Product[];
  category: string;
}

export default function ProductList({ products, category }: ProductListProps) {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col space-y-6">
        <h2 className="text-3xl font-bold text-amber-800 text-center md:text-left">Our {category}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-amber-200 rounded-lg p-4 shadow-md hover:shadow-lg transition duration-300"
            >
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={150}
                height={150}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-xl font-semibold text-amber-800">{product.name}</h3>
              <p className="text-amber-600">${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
