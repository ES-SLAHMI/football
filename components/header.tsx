"use client"

import { Menu, X, MessageCircle } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const handleWhatsAppContact = () => {
    const message =
      "🇲🇦 Hello! I'm interested in Morocco National Team merchandise. Please send me your catalog and pricing."
    const whatsappUrl = `https://wa.me/212XXXXXXXXX?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🇲🇦</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Morocco National Team</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-foreground hover:text-primary transition">
              Shop
            </a>
            <a href="#" className="text-foreground hover:text-primary transition">
              Team
            </a>
            <a href="#" className="text-foreground hover:text-primary transition">
              About
            </a>
            <a href="#" className="text-foreground hover:text-primary transition">
              Contact
            </a>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white gap-2 font-semibold hidden sm:flex"
              onClick={handleWhatsAppContact}
              title="Contact us on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden text-green-600 hover:text-green-700 hover:bg-green-50"
              onClick={handleWhatsAppContact}
              title="Contact us on WhatsApp"
            >
              <MessageCircle className="w-6 h-6" />
            </Button>

            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <a href="#" className="text-foreground hover:text-primary transition py-2">
              Shop
            </a>
            <a href="#" className="text-foreground hover:text-primary transition py-2">
              Team
            </a>
            <a href="#" className="text-foreground hover:text-primary transition py-2">
              About
            </a>
            <a href="#" className="text-foreground hover:text-primary transition py-2">
              Contact
            </a>
            <Button
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white gap-2 font-semibold w-full mt-2"
              onClick={handleWhatsAppContact}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
