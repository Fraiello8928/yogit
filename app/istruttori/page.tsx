import Header from "@/components/header"
import Footer from "@/components/footer"
import InstructorsSection from "@/components/instructors-section"

export default function IstruttoriPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              I Nostri <span className="text-purple-600">Istruttori</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Incontra il team di maestri esperti che ti guideranno nel tuo percorso
            </p>
          </div>
        </section>

        <InstructorsSection />
      </main>
      <Footer />
    </div>
  )
}
