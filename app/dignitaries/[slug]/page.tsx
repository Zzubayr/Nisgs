import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award, Briefcase } from "lucide-react"

type Patron = { name: string; title: string; bio: string; image: string }

const patronsData: Record<string, Patron> = {
  "surv-peter-evarie": {
    name: "Surv. Peter Evarie",
    title: "Patron",
    image: "/EVARIE.jpg",
    bio: `Surv. Peter Evarie is an accomplished Nigerian surveying professional with over three decades of experience in the oil and gas industry. He is recognized for his leadership as Chief Surveyor and Project Manager at Shell Nigeria and for his academic contributions as an Associate Lecturer at the University of Lagos.`,
  },
  "surv-odeyemi-kazeem": {
    name: "Surv. Odeyemi Kazeem",
    title: "Patron",
    image: "/KAZEEM.jpg",
    bio: `Surv. Odeyemi Kazeem is a seasoned surveyor and renowned tutor. He earned Bachelor and Masters degrees from the Department of Surveying and Geoinformatics at the University of Lagos and has guided countless professionals through his teaching and mentoring.`,
  },
}

type PageProps = {
  params: { slug: string }
}

export default function PatronProfilePage({ params }: PageProps) {
  const patron = patronsData[params.slug]

  if (!patron) {
    return (
      <div className="min-h-screen bg-black text-white pt-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Link href="/dignitaries">
            <Button
              variant="outline"
              className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white mb-8 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dignitaries
            </Button>
          </Link>
          <p className="text-gray-400">Profile not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link href="/dignitaries">
          <Button
            variant="outline"
            className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white mb-8 bg-transparent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dignitaries
          </Button>
        </Link>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-1 bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="relative mb-4">
                  <img
                    src={patron.image || "/placeholder.svg"}
                    alt={patron.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-green-500/30"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-green-400 mb-2">{patron.name}</h2>
                <p className="text-green-300 font-semibold mb-4">{patron.title}</p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Surveying Professional</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Industry Expert</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="md:col-span-2">
            <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-green-400 mb-6">About {patron.name}</h3>
                <div className="space-y-6 text-gray-300">
                  <p className="leading-relaxed">{patron.bio}</p>

                  {patron.name === "Surv. Peter Evarie" && (
                    <>
                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Career in Oil and Gas</h4>
                        <p className="leading-relaxed">
                          Evarie has built a distinguished career supporting major projects worldwide, from exploration
                          to decommissioning. At Shell Nigeria, he served in key roles including Chief Surveyor, Project
                          Manager, and Manager of Geomatics, blending technical expertise with strategic project
                          leadership across offshore projects on multiple continents.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Academic Role</h4>
                        <p className="leading-relaxed">
                          He has served as an Associate Lecturer at the University of Lagos since 2010, contributing to
                          the training of future engineering and geospatial professionals.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Professional Excellence</h4>
                        <p className="leading-relaxed">
                          Evarie is a certified quality management system auditor and has represented Shell in
                          high-level professional meetings, including engagements with the Nigeria Hydrological Services
                          Agency (NIHSA).
                        </p>
                      </div>
                    </>
                  )}

                  {patron.name === "Surv. Odeyemi Kazeem" && (
                    <>
                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Educational Background</h4>
                        <p className="leading-relaxed">
                          He holds both Bachelor and Masters degrees from the Department of Surveying and Geoinformatics
                          at the University of Lagos.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Academic Career</h4>
                        <p className="leading-relaxed">
                          Before transitioning to private practice, he lectured in the Department of Surveying and
                          Geoinformatics at the Federal Polytechnic, Ilaro, where he helped shape future surveying
                          professionals.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">
                          Private Practice and Educational Initiative
                        </h4>
                        <p className="leading-relaxed">
                          He founded ODECAZDEO Campus-Link Tutorials in Ogun State, a respected program that has prepared
                          surveyors, engineers, medical doctors, pharmacists, accountants, and lawyers for successful
                          careers.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-green-400 mb-3">Personal Life</h4>
                        <p className="leading-relaxed">
                          Surv. Odeyemi Kazeem is married to RDN Odeyemi Rahmot and is blessed with two sons, Khalid and
                          Khalil.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
