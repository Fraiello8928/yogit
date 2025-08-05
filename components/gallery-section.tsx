"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const galleryImages = [
    {
      src: "/yoga-studio-main.png",
      alt: "Studio principale con vista panoramica",
      title: "Studio Principale",
    },
    {
      src: "/meditation-room.png",
      alt: "Sala meditazione tranquilla",
      title: "Sala Meditazione",
    },
    {
      src: "/group-yoga-class.png",
      alt: "Lezione di gruppo in corso",
      title: "Lezioni di Gruppo",
    },
    {
      src: "/yoga-relaxation-area.png",
      alt: "Area relax e tisane",
      title: "Area Relax",
    },
    {
      src: "/yoga-changing-rooms.png",
      alt: "Spogliatoi moderni e puliti",
      title: "Spogliatoi",
    },
    {
      src: "/yoga-reception.png",
      alt: "Reception accogliente",
      title: "Reception",
    },
  ]

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)
    }
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Il Nostro <span className="text-purple-600">Studio</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Scopri i nostri spazi moderni e accoglienti, progettati per il tuo benessere e la tua pratica yoga.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => openLightbox(index)}
            >
              <div className="relative">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/90 px-4 py-2 rounded-full text-gray-800 font-medium">Visualizza</div>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-gray-800">{image.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              <Button
                variant="ghost"
                size="icon"
                className="absolute -top-12 right-0 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              <div className="relative">
                <Image
                  src={galleryImages[selectedImage].src || "/placeholder.svg"}
                  alt={galleryImages[selectedImage].alt}
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-lg"
                />

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>

              <div className="text-center mt-4">
                <h3 className="text-white text-xl font-semibold">{galleryImages[selectedImage].title}</h3>
                <p className="text-gray-300 text-sm mt-1">
                  {selectedImage + 1} di {galleryImages.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
