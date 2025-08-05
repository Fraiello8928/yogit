import Image from "next/image"
import { Heart, Users, Award } from "lucide-react"

export default function AboutSection() {
  const features = [
    {
      icon: Heart,
      title: "Benessere Totale",
      description: "Equilibrio perfetto tra corpo, mente e spirito attraverso pratiche millenarie.",
    },
    {
      icon: Users,
      title: "Comunità Accogliente",
      description: "Unisciti a una famiglia di praticanti che condividono la stessa passione.",
    },
    {
      icon: Award,
      title: "Istruttori Certificati",
      description: "Impara dai migliori maestri con anni di esperienza e certificazioni internazionali.",
    },
  ]

  return (
    <section id="chi-siamo" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                La Nostra <span className="text-purple-600">Missione</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Da oltre 10 anni, Yogist è il punto di riferimento per chi cerca un approccio autentico e trasformativo
                allo yoga. La nostra missione è guidare ogni persona verso la scoperta del proprio potenziale interiore.
              </p>
            </div>

            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/yoga-studio-practice.png"
                alt="Studio yoga con praticanti"
                width={500}
                height={500}
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-purple-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold">1000+</div>
              <div className="text-sm opacity-90">Studenti Felici</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
