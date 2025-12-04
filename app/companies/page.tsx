import Link from "next/link"
import { ArrowLeft, ArrowRight, Globe, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type Company = {
  name: string
  logo: string
  summary: string
  details: string
  services: string[]
  location: string
  link: string
  anchor: string
}

const companies: Company[] = [
  {
    name: "G.O.S.L. Nigeria Limited",
    logo: "/gosl-logo.jpeg",
    summary: "Offshore survey and support services to Nigeria's oil and gas sector.",
    details:
      "Founded in 2005, G.O.S.L. Nigeria Limited delivers seabed surveys, positioning, offshore construction support, USV surveys, ROV services, and marine services for complex projects.",
    services: ["Offshore survey and positioning", "ROV and USV survey services", "Offshore construction support"],
    location: "Nigeria – Offshore operations",
    link: "https://www.goslng.com/",
    anchor: "gosl-nigeria-limited",
  },
  {
    name: "OTIC Surveys",
    logo: "/otic-survey.jpg",
    summary: "Full-service land surveying and digital mapping company based in Lagos.",
    details:
      "Registered Land Surveyors offering land/property surveys, topographic and bathymetric surveys, digital mapping, setting-out and as-built surveys, route surveys, and drone-enabled GIS capture.",
    services: ["Land and property surveys", "Topographic, route, and bathymetric surveys", "Digital map production"],
    location: "Lagos, Nigeria",
    link: "https://oticsurveys.com/",
    anchor: "otic-surveys",
  },
  {
    name: "Compass Survey Limited",
    logo: "/compass-survey-limited.png",
    summary: "Technology-driven marine and terrestrial survey solutions across Africa.",
    details:
      "Compass Survey advances safety, efficiency, and sustainability in geospatial operations—delivering data that empowers critical decisions, protects ecosystems, and drives national development.",
    services: ["Marine and terrestrial surveying", "Technology-led geospatial solutions", "Environmental and safety-focused delivery"],
    location: "Africa-wide operations",
    link: "/contact",
    anchor: "compass-survey-limited",
  },
]

export default function CompaniesPage() {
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

          <h1 className="text-5xl font-bold mb-4 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
            Featured Surveying Companies
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Trusted partners delivering offshore, land, and marine surveying solutions with integrity and innovation.
          </p>
        </div>

        <div className="grid gap-8">
          {companies.map((company) => (
            <Card
              key={company.name}
              id={company.anchor}
              className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-500"
            >
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  <div className="flex items-center gap-4">
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="w-24 h-24 object-contain bg-white rounded-xl p-3 border border-green-500/30"
                    />
                    <div>
                      <h2 className="text-2xl font-bold text-white">{company.name}</h2>
                      <p className="text-sm text-green-300">{company.summary}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-4">
                    <p className="text-gray-300 leading-relaxed">{company.details}</p>
                    <div className="flex flex-wrap gap-3">
                      {company.services.map((service) => (
                        <span
                          key={service}
                          className="text-xs bg-green-900/40 border border-green-500/30 text-green-200 px-3 py-1 rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-green-400" />
                        {company.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                    <Link href={company.link} target={company.link.startsWith("http") ? "_blank" : undefined}>
                      {company.link.startsWith("http") ? "Visit Website" : "Contact Team"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    asChild
                    className="border-green-500 text-green-400 hover:bg-green-600/40 hover:text-white transition-all duration-300"
                  >
                    <Link href="/contact">
                      Partner With Us
                      <Globe className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
