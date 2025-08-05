import Image from "next/image"
import { Clock, Users, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"

export default function ClassesSection() {
  const classes = [
    {
      title: "Hatha Yoga",
      description: "Perfetto per principianti, focus su posture base e respirazione.",
      duration: "60 min",
      level: "Principiante",
      participants: "12",
      price: "€25",
      image: "/hatha-yoga-class.png",
    },
    {
      title: "Vinyasa Flow",
      description: "Sequenze dinamiche che collegano movimento e respiro.",
      duration: "75 min",
      level: "Intermedio",
      participants: "15",
      price: "€30",
      image: "/vinyasa-yoga.png",
    },
    {
      title: "Yin Yoga",
      description: "Pratica meditativa con posture tenute a lungo per il rilassamento.",
      duration: "90 min",
      level: "Tutti i livelli",
      participants: "10",
      price: "€35",
      image: "/yin-yoga-meditation.png",
    },
    {
      title: "Power Yoga",
      description: "Yoga dinamico e atletico per forza e flessibilità.",
      duration: "60 min",
      level: "Avanzato",
      participants: "8",
      price: "€40",
      image: "/power-yoga-workout.png",
    },
  ]

  return (
    <section id="corsi" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            I Nostri <span className="text-purple-600">Corsi</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Scegli tra una varietà di stili e livelli per trovare la pratica perfetta per le tue esigenze e il tuo
            percorso di crescita.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {classes.map((yogaClass, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative">
                  <Image
                    src={yogaClass.image || "/placeholder.svg"}
                    alt={yogaClass.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {yogaClass.price}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{yogaClass.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{yogaClass.description}</p>

                <div className="space-y-2 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    {yogaClass.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    Max {yogaClass.participants} partecipanti
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 mr-2" />
                    {yogaClass.level}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button className="w-full bg-purple-600 hover:bg-purple-700">Prenota Ora</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
