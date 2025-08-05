"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 pt-20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="text-center lg:text-left space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Diventa Più Bella
            <br />
            <span className="text-gray-800">Fuori</span> <span className="text-purple-600">& Dentro</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
            Scopri il potere trasformativo dello yoga. Unisciti alla nostra comunità e inizia il tuo viaggio verso il
            benessere fisico e mentale.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full">
              Chi Siamo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white px-8 py-3 rounded-full bg-transparent"
            >
              Scopri di Più
            </Button>
          </div>
        </div>

        {/* Hero Background Video */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] flex items-center justify-center">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src="/videoyoga.mp4"
            autoPlay
            loop
            muted
            playsInline
            poster="/images/yoga-hero.jpg"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/40 to-pink-600/40"></div>
          {/* Text Overlay */}
          <div className="relative z-10 flex items-end p-8 w-full h-full">
            <div className="text-white">
              <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">Inizia il Tuo Viaggio</h3>
              <p className="text-sm opacity-90 drop-shadow-md">Scopri la pace interiore attraverso lo yoga</p>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-200 rounded-full opacity-50"></div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-200 rounded-full opacity-50"></div>
        </div>
      </div>
    </section>
  )
}
