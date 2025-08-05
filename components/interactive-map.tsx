"use client"

import { useState } from "react"
import { MapPin, Navigation, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState(0)

  const locations = [
    {
      id: 0,
      name: "Yogist Milano Centro",
      address: "Via Roma 123, 20121 Milano",
      phone: "+39 02 1234 5678",
      hours: "Lun-Ven: 7:00-21:00, Sab-Dom: 8:00-19:00",
      coordinates: { lat: 45.4642, lng: 9.19 },
    },
    {
      id: 1,
      name: "Yogist Milano Porta Nuova",
      address: "Corso Garibaldi 45, 20121 Milano",
      phone: "+39 02 8765 4321",
      hours: "Lun-Ven: 6:30-22:00, Sab-Dom: 8:00-20:00",
      coordinates: { lat: 45.4853, lng: 9.1889 },
    },
  ]

  const openInGoogleMaps = (location: (typeof locations)[0]) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${location.coordinates.lat},${location.coordinates.lng}`
    window.open(url, "_blank")
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Interactive Map */}
      <div className="relative">
        <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg h-96 relative overflow-hidden">
          {/* Google Maps Embed */}
          <div className="absolute inset-0 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.0!2d9.19!3d45.4642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c1493f1275e7%3A0x3cffcd13c6740e8d!2sVia%20Roma%2C%20Milano%2C%20MI%2C%20Italy!5e0!3m2!1sen!2sit!4v1640995200000!5m2!1sen!2sit"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            />
          </div>

          {/* Location Markers Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {locations.map((location, index) => (
              <div
                key={location.id}
                className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer pointer-events-auto ${
                  selectedLocation === index ? "bg-purple-600" : "bg-pink-500"
                } animate-pulse`}
                style={{
                  left: `${30 + index * 40}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                onClick={() => setSelectedLocation(index)}
              />
            ))}
          </div>
        </div>

        {/* Location Selector */}
        <div className="flex space-x-2 mt-4">
          {locations.map((location, index) => (
            <Button
              key={location.id}
              variant={selectedLocation === index ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedLocation(index)}
              className={selectedLocation === index ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              <MapPin className="h-4 w-4 mr-1" />
              {location.name.split(" ").pop()}
            </Button>
          ))}
        </div>
      </div>

      {/* Location Details */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">{locations[selectedLocation].name}</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-800">Indirizzo</p>
                <p className="text-gray-600">{locations[selectedLocation].address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Phone className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-800">Telefono</p>
                <p className="text-gray-600">{locations[selectedLocation].phone}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-purple-600 mt-0.5" />
              <div>
                <p className="font-medium text-gray-800">Orari</p>
                <p className="text-gray-600">{locations[selectedLocation].hours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <Button
            onClick={() => openInGoogleMaps(locations[selectedLocation])}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            <Navigation className="h-4 w-4 mr-2" />
            Apri in Google Maps
          </Button>

          <Button
            variant="outline"
            onClick={() => window.open(`tel:${locations[selectedLocation].phone}`, "_self")}
            className="w-full"
          >
            <Phone className="h-4 w-4 mr-2" />
            Chiama Ora
          </Button>
        </div>

        {/* Transportation Info */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 mb-2">Come Raggiungerci</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p>🚇 Metro: Duomo (M1, M3) - 5 min a piedi</p>
            <p>🚌 Autobus: Linee 54, 61 - Fermata Via Roma</p>
            <p>🚗 Parcheggio: Garage Centrale - 2 min a piedi</p>
            <p>🚲 Bike sharing: Stazione BikeMi a 50m</p>
          </div>
        </div>
      </div>
    </div>
  )
}
