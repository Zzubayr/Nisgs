"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, Users } from "lucide-react"

export default function GalleryPage() {
  const galleryItems = [
    {
      title: "Foundation Ceremony",
      year: "1968",
      description: "Groundbreaking ceremony for the first academic building.",
      category: "Historical",
      attendees: "200+",
      image: "/historical-university.png",
    },
    {
      title: "First Graduation",
      year: "1972",
      description: "Celebrating our pioneers - the first graduating class of 45 students.",
      category: "Graduation",
      attendees: "500+",
      image: "/university-event-thumbnail.png",
    },
    {
      title: "New Campus Opening",
      year: "1985",
      description: "Inauguration of the modern campus facilities.",
      category: "Infrastructure",
      attendees: "1000+",
      image: "/historical-university.png",
    },
    {
      title: "Technology Integration",
      year: "1995",
      description: "Embracing digital transformation with our first computer lab.",
      category: "Technology",
      attendees: "300+",
      image: "/university-event-thumbnail.png",
    },
    {
      title: "International Recognition",
      year: "2005",
      description: "Global academic partnerships and MOUs with international universities.",
      category: "Partnership",
      attendees: "150+",
      image: "/historical-university.png",
    },
    {
      title: "Modern Facilities",
      year: "2020",
      description: "State-of-the-art learning spaces featuring new research labs and smart classrooms.",
      category: "Infrastructure",
      attendees: "800+",
      image: "/university-event-thumbnail.png",
    },
  ]

  const categories = ["All", "Historical", "Graduation", "Infrastructure", "Technology", "Partnership"]
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const filteredGallery =
    selectedCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <Link href="/">
            <Button
              variant="outline"
              className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white mb-6 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Historical Gallery
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mb-8">
            Journey through decades of academic excellence and memorable moments that shaped our institution.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`border-green-500 transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "text-green-400 hover:bg-green-600/40 hover:text-white bg-transparent"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item, i) => (
            <div key={`${item.title}-${i}`} className="relative group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {item.category}
                      </span>
                      <span className="text-green-400 font-bold text-lg">{item.year}</span>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-300 mb-3">{item.description}</p>
                    <div className="flex items-center text-sm text-gray-400">
                      <Users className="w-4 h-4 mr-1" />
                      {item.attendees} attendees
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover overlay with details */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center text-white text-sm">
                    <Calendar className="w-4 h-4 mr-2 text-green-400" />
                    {item.year}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-6">Have historical photos to share?</p>
          <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300 px-8 py-3">
            Contribute to Gallery
          </Button>
        </div>
      </div>
    </div>
  )
}
