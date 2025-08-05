import Image from "next/image"
import { Instagram, Facebook, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InstructorsSection() {
  const instructors = [
    {
      name: "Sofia Rossi",
      specialty: "Hatha & Vinyasa Yoga",
      experience: "8 anni di esperienza",
      description: "Certificata RYT-500, specializzata in yoga terapeutico e mindfulness.",
      image: "/female-yoga-instructor-portrait.png",
      social: {
        instagram: "#",
        facebook: "#",
        twitter: "#",
      },
    },
    {
      name: "Marco Bianchi",
      specialty: "Power & Ashtanga Yoga",
      experience: "12 anni di esperienza",
      description: "Maestro di Ashtanga con formazione tradizionale in India.",
      image: "/male-yoga-instructor.png",
      social: {
        instagram: "#",
        facebook: "#",
        twitter: "#",
      },
    },
    {
      name: "Elena Verdi",
      specialty: "Yin & Restorative Yoga",
      experience: "6 anni di esperienza",
      description: "Esperta in yoga rilassante e tecniche di meditazione profonda.",
      image: "/female-yoga-teacher-meditation.png",
      social: {
        instagram: "#",
        facebook: "#",
        twitter: "#",
      },
    },
  ]

  return (
    <section id="istruttori" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            I Nostri <span className="text-purple-600">Istruttori</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Incontra il nostro team di maestri esperti, ognuno con la propria specializzazione e passione per guidarti
            nel tuo percorso yoga.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <div key={index} className="group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={instructor.image || "/placeholder.svg"}
                  alt={instructor.name}
                  width={300}
                  height={400}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex space-x-3 justify-center">
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Instagram className="h-5 w-5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Facebook className="h-5 w-5" />
                      </Button>
                      <Button size="icon" variant="ghost" className="text-white hover:bg-white/20">
                        <Twitter className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{instructor.name}</h3>
                <p className="text-purple-600 font-medium mb-2">{instructor.specialty}</p>
                <p className="text-sm text-gray-500 mb-3">{instructor.experience}</p>
                <p className="text-gray-600 text-sm">{instructor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
