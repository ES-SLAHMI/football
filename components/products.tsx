"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Morocco Official Football Kit - Red",
    category: "Players",
    price: 899,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-05%20%C3%A0%2021.19.14_55c8fec6-qP3ZvJMKtReVPWYiRW45lnxpqWKK9D.jpg",
    description:
      "Complete Morocco National Team kit - red jersey with green collar and white shorts with official emblem",
  },
  {
    id: 2,
    name: "Morocco Team Jersey - Black with Gold Emblem",
    category: "Players",
    price: 549,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-05%20%C3%A0%2013.00.02_0025192e-hVPynZS256j3q430NbiixusdcDtqt4.jpg",
    description: "Official Morocco National Team black jersey with embroidered coat of arms and gold details",
  },
  {
    id: 3,
    name: "Morocco Flag Scarf",
    category: "Fans",
    price: 249,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-10-05%20%C3%A0%2021.31.58_7cabc904-Rdl5dng8Y3n8zjD42l69zQth7ZenZc.jpg",
    description: "Premium Morocco flag scarf with national emblem - perfect for supporters and staff",
  },
  {
    id: 4,
    name: "Morocco Team Training Shorts",
    category: "Players",
    price: 349,
    image: "/morocco-team-training-shorts-red-white.jpg",
    description: "Lightweight training shorts with Morocco emblem and ventilation panels",
  },
  {
    id: 5,
    name: "Morocco Team Socks - Pack of 3",
    category: "Players",
    price: 199,
    image: "/morocco-team-socks-red-green-gold.jpg",
    description: "Premium quality team socks with Morocco colors and emblem",
  },
  {
    id: 6,
    name: "Morocco Team Cap",
    category: "Players",
    price: 279,
    image: "/morocco-team-cap-red-emblem.jpg",
    description: "Official Morocco team cap with embroidered crest and adjustable strap",
  },
  {
    id: 7,
    name: "Morocco Team Hoodie",
    category: "Players",
    price: 749,
    image: "/morocco-team-hoodie-black-red.jpg",
    description: "Premium Morocco National Team hoodie with embroidered crest and kangaroo pocket",
  },
  {
    id: 8,
    name: "Staff Training Jacket",
    category: "Staff",
    price: 599,
    image: "/morocco-staff-training-jacket.jpg",
    description: "Professional Morocco team staff training jacket with waterproof material",
  },
  {
    id: 9,
    name: "Morocco Team Polo Shirt",
    category: "Staff",
    price: 449,
    image: "/morocco-team-polo-shirt-red.jpg",
    description: "Elegant Morocco team polo shirt for coaching and support staff",
  },
  {
    id: 10,
    name: "Morocco Team Backpack",
    category: "Players",
    price: 399,
    image: "/morocco-team-backpack-sports.jpg",
    description: "Durable sports backpack with Morocco emblem and multiple compartments",
  },
  {
    id: 11,
    name: "Morocco Team Water Bottle",
    category: "Fans",
    price: 149,
    image: "/morocco-team-water-bottle.jpg",
    description: "Insulated water bottle with Morocco National Team branding",
  },
  {
    id: 12,
    name: "Morocco Team Wristband - Pack of 2",
    category: "Fans",
    price: 99,
    image: "/morocco-team-wristband-red-green.jpg",
    description: "Supportive wristbands in Morocco colors with emblem",
  },
]

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const categories = ["All", "Players", "Staff", "Fans"]
  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  const handleWhatsAppOrder = (productName, price) => {
    const message = `🇲🇦 *Morocco Team Merchandise Order*\n\nProduct: ${productName}\nPrice: ${price} DH\n\nPlease confirm availability and delivery details.`
    const whatsappUrl = `https://wa.me/212XXXXXXXXX?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Official Collection</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Morocco National Team Merchandise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Authentic Morocco National Team apparel for players, coaching staff, and supporters. All prices in Moroccan
            Dirham (DH).
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition group flex flex-col">
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-4 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-bold text-primary">{product.price} DH</span>
                  <Button
                    size="lg"
                    className="bg-green-600 hover:bg-green-700 text-white gap-2 font-semibold"
                    onClick={() => handleWhatsAppOrder(product.name, product.price)}
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
