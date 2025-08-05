import Header from "@/components/header"
import Footer from "@/components/footer"
import ClassesSection from "@/components/classes-section"

export default function CorsiPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              I Nostri <span className="text-purple-600">Corsi</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trova il corso perfetto per il tuo livello e i tuoi obiettivi
            </p>
          </div>
        </section>

        <ClassesSection />

        {/* Schedule Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Orari delle Lezioni</h2>
            <div className="max-w-4xl mx-auto bg-gray-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-7 gap-4 text-center">
                <div className="font-semibold text-gray-800">Orario</div>
                <div className="font-semibold text-gray-800">Lunedì</div>
                <div className="font-semibold text-gray-800">Martedì</div>
                <div className="font-semibold text-gray-800">Mercoledì</div>
                <div className="font-semibold text-gray-800">Giovedì</div>
                <div className="font-semibold text-gray-800">Venerdì</div>
                <div className="font-semibold text-gray-800">Weekend</div>

                <div className="text-sm text-gray-600">7:00</div>
                <div className="text-sm bg-purple-100 p-2 rounded">Hatha</div>
                <div className="text-sm"></div>
                <div className="text-sm bg-purple-100 p-2 rounded">Hatha</div>
                <div className="text-sm"></div>
                <div className="text-sm bg-purple-100 p-2 rounded">Hatha</div>
                <div className="text-sm bg-yellow-100 p-2 rounded">Vinyasa</div>

                <div className="text-sm text-gray-600">18:30</div>
                <div className="text-sm bg-green-100 p-2 rounded">Vinyasa</div>
                <div className="text-sm bg-blue-100 p-2 rounded">Yin</div>
                <div className="text-sm bg-green-100 p-2 rounded">Vinyasa</div>
                <div className="text-sm bg-red-100 p-2 rounded">Power</div>
                <div className="text-sm bg-blue-100 p-2 rounded">Yin</div>
                <div className="text-sm bg-green-100 p-2 rounded">Vinyasa</div>

                <div className="text-sm text-gray-600">20:00</div>
                <div className="text-sm bg-red-100 p-2 rounded">Power</div>
                <div className="text-sm bg-green-100 p-2 rounded">Vinyasa</div>
                <div className="text-sm bg-red-100 p-2 rounded">Power</div>
                <div className="text-sm bg-blue-100 p-2 rounded">Yin</div>
                <div className="text-sm bg-green-100 p-2 rounded">Vinyasa</div>
                <div className="text-sm bg-blue-100 p-2 rounded">Yin</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
