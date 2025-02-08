"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const images = [
  {
    url: "/images/hero-whiskey.jpg",
    alt: "Premium whiskey bottles with warm lighting",
  },
  {
    url: "/images/hero-wine.jpg",
    alt: "Elegant wine bottles in cellar",
  },
  {
    url: "/images/hero-premium.jpg",
    alt: "Premium whiskey bottle with dramatic lighting",
  },
  {
    url: "/images/hero-bar.jpg",
    alt: "Classic bar setup with various liquor bottles",
  },
]

export default function HeroBanner() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-[60vh] overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={image.url || "/placeholder.svg"}
            alt={image.alt}
            layout="fill"
            objectFit="cover"
            priority={index === 0}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-mahogany-950 bg-opacity-50 flex items-center justify-center">
        <div className="text-center text-cream-100">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Welcome to JR Market</h1>
          <p className="text-xl md:text-2xl mb-8 font-sans">Discover our premium selection of spirits</p>
          <button className="bg-gold-600 hover:bg-gold-700 text-mahogany-950 font-bold py-2 px-4 rounded-full transition duration-300">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  )
}

