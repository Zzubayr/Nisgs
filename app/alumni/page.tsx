"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award, MapPin, Briefcase, Calendar } from "lucide-react"

export default function AlumniPage() {
  const alumni = [
    {
      name: "Dr. Sarah Johnson",
      year: "2010",
      position: "Senior GIS Analyst at ESRI",
      location: "California, USA",
      image: "/professional-businesswoman.png",
      bio: "Leading innovative GIS solutions for urban planning and environmental monitoring across 15+ countries.",
      achievements: [
        "Published 25+ research papers",
        "Led $2M GIS infrastructure project",
        "UNESCO Geospatial Excellence Award 2023",
      ],
      department: "Surveying & Geoinformatics",
    },
    {
      name: "Prof. Michael Chen",
      year: "2008",
      position: "Professor of Geoinformatics",
      location: "Singapore",
      image: "/professional-man-academic.png",
      bio: "Published researcher in remote sensing and spatial analysis methodologies with global impact.",
      achievements: ["50+ peer-reviewed publications", "Director of Remote Sensing Lab", "IEEE Fellow 2022"],
      department: "Surveying & Geoinformatics",
    },
    {
      name: "Eng. Amara Okafor",
      year: "2012",
      position: "Lead Surveyor at Shell Nigeria",
      location: "Lagos, Nigeria",
      image: "/professional-woman-engineer.png",
      bio: "Specializing in offshore surveying and petroleum geoscience applications across West Africa.",
      achievements: ["Led 10+ offshore projects", "Safety Excellence Award 2021", "Mentor to 50+ junior engineers"],
      department: "Surveying & Geoinformatics",
    },
    {
      name: "Dr. James Adebayo",
      year: "2009",
      position: "Data Scientist at Google",
      location: "London, UK",
      image: "/african-data-scientist.png",
      bio: "Pioneering machine learning applications in large-scale data processing and analytics.",
      achievements: ["Google AI Research Team", "10+ ML Patents", "TED Speaker 2023"],
      department: "Computer Science",
    },
    {
      name: "Prof. Grace Okoro",
      year: "2005",
      position: "Head of Statistics, University of Ibadan",
      location: "Ibadan, Nigeria",
      image: "/african-woman-professor-statistics.png",
      bio: "Leading research in biostatistics and public health data analysis across Africa.",
      achievements: ["WHO Statistical Consultant", "30+ Research Publications", "Excellence in Teaching Award"],
      department: "Statistics",
    },
    {
      name: "Dr. Emmanuel Nwosu",
      year: "2011",
      position: "Quantum Physicist at IBM Research",
      location: "New York, USA",
      image: "/african-physicist-researcher.png",
      bio: "Advancing quantum computing research and developing next-generation quantum algorithms.",
      achievements: ["IBM Research Excellence Award", "15+ Nature Publications", "Quantum Computing Pioneer"],
      department: "Physics",
    },
  ]

  const departments = ["All", "Surveying & Geoinformatics", "Computer Science", "Mathematics", "Statistics", "Physics"]
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All")

  const filteredAlumni =
    selectedDepartment === "All"
      ? alumni
      : alumni.filter((person) => person.department === selectedDepartment)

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

          <h1 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
            Our Alumni Network
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mb-8">
            Connect with successful graduates making impact across the globe. Our alumni community spans continents and
            industries.
          </p>

          {/* Department Filter */}
          <div className="flex flex-wrap gap-4 mb-8">
            {departments.map((dept) => {
              const isActive = selectedDepartment === dept
              return (
                <Button
                  key={dept}
                  variant={isActive ? "default" : "outline"}
                  className={`border-green-500 transition-all duration-300 ${
                    isActive
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "text-green-400 hover:bg-green-600/40 hover:text-white bg-transparent"
                  }`}
                  onClick={() => setSelectedDepartment(dept)}
                >
                  {dept}
                </Button>
              )
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAlumni.map((person, index) => (
            <Card
              key={index}
              className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-500"
            >
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="relative mb-4">
                    <img
                      src={person.image || "/placeholder.svg"}
                      alt={person.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-green-500/30"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                      <Award className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-green-400">{person.name}</h3>
                  <div className="space-y-2 text-sm text-gray-400">
                    <div className="flex items-center justify-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      Class of {person.year}
                    </div>
                    <div className="flex items-center justify-center">
                      <Briefcase className="w-4 h-4 mr-2" />
                      {person.department}
                    </div>
                    <div className="flex items-center justify-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {person.location}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-white mb-2">{person.position}</p>
                  <p className="text-sm text-gray-300 mb-4">{person.bio}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-green-400 mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {person.achievements.slice(0, 2).map((achievement, i) => (
                      <li key={i} className="text-xs text-gray-400 flex items-start">
                        <Award className="w-3 h-3 text-green-400 mr-1 mt-0.5 shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href="/contact">
                  <Button className="w-full bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                    Request Introduction
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-400 mb-6">Want to be featured in our alumni directory?</p>
          <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300 px-8 py-3">
            Submit Your Profile
          </Button>
        </div>
      </div>
    </div>
  )
}
