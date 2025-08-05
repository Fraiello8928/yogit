"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Giulia Romano",
      role: "Studentessa da 2 anni",
      content:
        "Yogist ha trasformato completamente la mia vita. Non solo ho migliorato la mia flessibilità, ma ho trovato una pace interiore che non pensavo possibile.",
      rating: 5,
      image: "/happy-woman-testimonial.png",
    },
    {
      name: "Alessandro Conti",
      role: "Praticante avanzato",
      content:
        "Gli istruttori sono incredibilmente preparati e attenti. Ogni lezione è un viaggio di scoperta personale. Consiglio vivamente questo studio.",
      rating: 5,
      image: "/satisfied-man-testimonial.png",
    },
    {
      name: "Maria Ferretti",
      role: "Principiante",
      content:
        "Ero molto nervosa per la mia prima lezione, ma l'ambiente accogliente e i maestri pazienti mi hanno fatto sentire subito a casa.",
      rating: 5,
      image: "/smiling-woman-yoga-student.png",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Cosa Dicono i Nostri <span className="text-purple-600">Studenti</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Le testimonianze autentiche di chi ha scelto Yogist per il proprio percorso di crescita personale e
            benessere.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="text-center">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
                "{testimonials[currentTestimonial].content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center space-x-4">
                <Image
                  src={testimonials[currentTestimonial].image || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  width={80}
                  height={80}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-800 text-lg">{testimonials[currentTestimonial].name}</div>
                  <div className="text-purple-600">{testimonials[currentTestimonial].role}</div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevTestimonial}
                className="text-gray-400 hover:text-purple-600"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentTestimonial ? "bg-purple-600" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={nextTestimonial}
                className="text-gray-400 hover:text-purple-600"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
