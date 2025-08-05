import Header from "@/components/header"
import Footer from "@/components/footer"
import AboutSection from "@/components/about-section"

export default function ChiSiamoPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Chi <span className="text-purple-600">Siamo</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Scopri la storia di Yogist e la nostra passione per lo yoga autentico
            </p>
          </div>
        </section>

        <AboutSection />

        {/* Story Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">La Nostra Storia</h2>
              <div className="prose prose-lg mx-auto text-gray-600">
                <p>
                  Yogist nasce nel 2014 dal sogno di Sofia Rossi, una giovane insegnante di yoga che aveva appena
                  completato la sua formazione in India. Dopo anni di pratica personale e studio approfondito delle
                  tradizioni yogiche, Sofia sentiva il bisogno di creare uno spazio dove autenticità e modernità
                  potessero convivere.
                </p>
                <p>
                  Il nostro studio ha iniziato in un piccolo spazio nel cuore di Milano, con solo tre classi
                  settimanali. La passione e la dedizione del nostro team hanno fatto crescere rapidamente la nostra
                  comunità, portandoci a diventare uno dei centri yoga più rispettati della città.
                </p>
                <p>
                  Oggi, Yogist ospita oltre 1000 studenti e offre più di 50 classi settimanali, mantenendo sempre al
                  centro la qualità dell'insegnamento e il benessere dei nostri praticanti.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
