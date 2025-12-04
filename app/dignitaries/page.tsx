import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award, Briefcase, Crown } from "lucide-react"

export default function DignitariesPage() {
  const headOfDepartment = {
    name: "Prof. Olusola Gabriel Omogunloye (O.G.)",
    title: "Head of Department",
    role: "Professor of Surveying & Geoinformatics",
    image: "/PROF-OG.jpg",
    shortBio: "Head of the Department of Surveying and Geoinformatics at the University of Lagos.",
    fullBio:
      "Prof. Olusola Gabriel Omogunloye (O.G.) is the Head of the Department of Surveying and Geoinformatics at the University of Lagos, where he serves as a distinguished Professor. His expertise spans Geodesy, Engineering Surveying, Remote Sensing, and Geographic Information Systems (GIS). He has led impactful research projects, including advanced modeling of traffic congestion across Lagos State.",
    achievements: [
      "Expertise in Geodesy, Engineering Surveying, Remote Sensing, and GIS",
      "Led impactful research projects in traffic congestion modeling",
    ],
  }

  const staffAdvisor = {
    name: "Dr. Emmanuel Gbenga Ayodele",
    title: "Staff Advisor",
    role: "Senior Lecturer & NISGS UNILAG Chapter Adviser",
    image: "/AYODELE.jpg",
    shortBio: "Senior Lecturer in Surveying & Geoinformatics and Staff Adviser for NISGS UNILAG Chapter.",
    fullBio:
      "Dr. Emmanuel Gbenga Ayodele is a Senior Lecturer in the Department of Surveying and Geoinformatics at the University of Lagos and the Staff Adviser for the NISGS UNILAG Chapter. He holds a Ph.D. from Newcastle University, where his research focused on using Bluetooth wireless communication for intelligent traffic monitoring. His work spans intelligent transport systems, UAV mapping, geospatial modelling, and sustainable transport solutions. Guided by his principle of Service with Integrity, Dr. Ayodele has contributed to notable national geospatial and hydrographic projects, advancing modern geomatics practice in Nigeria.",
    achievements: [
      "Ph.D. from Newcastle University in intelligent transport systems",
      "Specialization in UAV mapping, geospatial modelling, and sustainable transport",
    ],
  }

  const patrons = [
    {
      name: "SURV. PETER EVARIE",
      role: "Distinguished Patron",
      image: "/EVARIE.jpg",
      slug: "surv-peter-evarie",
      shortBio: "Accomplished surveying leader with 30+ years in the oil and gas industry.",
      fullBio:
        "Surv. Peter Evarie is an accomplished Nigerian surveying professional with over three decades of experience in the oil and gas industry, recognized for his leadership as Chief Surveyor and Project Manager at Shell Nigeria and his academic contributions as an Associate Lecturer at the University of Lagos. His work spans offshore operations, contract management, safety initiatives, and technology deployment across major international projects, blending technical expertise with strategic project leadership.",
      achievements: [
        "30+ years in the oil and gas industry",
        "Former Chief Surveyor and Project Manager at Shell Nigeria",
        "Associate Lecturer at the University of Lagos",
      ],
    },
    {
      name: "SURV. ODEYEMI KAZEEM",
      role: "Distinguished Patron",
      image: "/KAZEEM.jpg",
      slug: "surv-odeyemi-kazeem",
      shortBio: "Renowned surveying professional dedicated to mentorship and excellence.",
      fullBio:
        "Surv. Odeyemi Kazeem is a seasoned surveyor who earned his Bachelor and Masters degrees from the Department of Surveying and Geoinformatics at the University of Lagos. He previously lectured at the Federal Polytechnic, Ilaro before founding ODECAZDEO Campus-Link Tutorials in Ogun State, a respected program that has prepared surveyors, engineers, medical professionals, and other specialists for successful careers. He remains committed to mentorship and excellence within the geoinformatics community.",
      achievements: [
        "Veteran surveyor and respected tutor",
        "Former lecturer at the Federal Polytechnic, Ilaro",
        "Founder of ODECAZDEO Campus-Link Tutorials",
      ],
    },
  ]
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
            Our Dignitaries
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Meet the visionary leaders and distinguished individuals guiding our institution. These key figures play
            pivotal roles in advancing excellence and fostering meaningful partnerships within our community.
          </p>
        </div>

        <div className="space-y-8">
          {/* ESTEEMED PERSONALITIES */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-6 h-6 text-green-400" />
              <h2 className="text-3xl font-bold text-green-400">ESTEEMED PERSONALITIES</h2>
            </div>

            {/* Head of Department */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-green-300 mb-4">HOD: Head of Department</h3>
              <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative mb-4">
                        <img
                          src={headOfDepartment.image || "/placeholder.svg"}
                          alt={headOfDepartment.name}
                          className="w-32 h-32 rounded-full object-cover border-4 border-green-500/50"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                          <Crown className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-green-400 text-center">{headOfDepartment.name}</h3>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-4 h-4 text-green-400" />
                          <p className="text-sm font-semibold text-white">{headOfDepartment.role}</p>
                        </div>
                        <p className="text-lg text-gray-300 mb-4">{headOfDepartment.shortBio}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-green-400 mb-3">Expertise:</h4>
                        <ul className="space-y-2">
                          {headOfDepartment.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-gray-300 flex items-start">
                              <Award className="w-4 h-4 text-green-400 mr-2 mt-0.5 shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href={`/dignitaries/hod`}>
                        <Button className="w-full bg-green-600 hover:bg-green-700 mt-6 transition-all duration-300">
                          View Full Profile
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Staff Advisor */}
            <div>
              <h3 className="text-lg font-semibold text-green-300 mb-4">Staff Advisor</h3>
              <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative mb-4">
                        <img
                          src={staffAdvisor.image || "/placeholder.svg"}
                          alt={staffAdvisor.name}
                          className="w-32 h-32 rounded-full object-cover border-4 border-green-500/50"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                          <Award className="w-5 h-5" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-green-400 text-center">{staffAdvisor.name}</h3>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Briefcase className="w-4 h-4 text-green-400" />
                          <p className="text-sm font-semibold text-white">{staffAdvisor.role}</p>
                        </div>
                        <p className="text-lg text-gray-300 mb-4">{staffAdvisor.shortBio}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-green-400 mb-3">Focus Areas:</h4>
                        <ul className="space-y-2">
                          {staffAdvisor.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-gray-300 flex items-start">
                              <Award className="w-4 h-4 text-green-400 mr-2 mt-0.5 shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href={`/dignitaries/staff-advisor`}>
                        <Button className="w-full bg-green-600 hover:bg-green-700 mt-6 transition-all duration-300">
                          View Full Profile
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* OUR PATRONS */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Crown className="w-6 h-6 text-green-400" />
              <h2 className="text-3xl font-bold text-green-400">OUR PATRONS</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {patrons.map((patron, index) => (
                <Card
                  key={index}
                  className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500"
                >
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <div className="relative mb-4">
                        <img
                          src={patron.image || "/placeholder.svg"}
                          alt={patron.name}
                          className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-green-500/50"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-green-600 rounded-full p-1.5">
                          <Crown className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-green-400 mb-1">{patron.name}</h3>
                      <p className="text-sm font-semibold text-green-300 mb-3">{patron.role}</p>
                      <p className="text-sm text-gray-300 mb-4">{patron.shortBio}</p>
                    </div>
                    <Link href={`/dignitaries/${patron.slug}`}>
                      <Button className="w-full bg-green-600 hover:bg-green-700 transition-all duration-300">
                        View Full Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Interested in supporting our institution?</p>
          <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300 px-8 py-3">
            Become a Partner
          </Button>
        </div>
      </div>
    </div>
  )
}

