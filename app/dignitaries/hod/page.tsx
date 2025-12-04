import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award, Briefcase, GraduationCap } from "lucide-react"

export default function HODProfilePage() {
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
          {/* Profile Card */}
          <Card className="md:col-span-1 bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="relative mb-4">
                  <img
                    src="/PROF-OG.jpg"
                    alt="Prof. Olusola Gabriel Omogunloye"
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-green-500/30"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-green-400 mb-2">Prof. Olusola Gabriel Omogunloye</h2>
                <p className="text-green-300 font-semibold mb-4">(O.G.)</p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Head of Department</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Department of Surveying and Geoinformatics</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">University of Lagos</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Full Bio */}
          <div className="md:col-span-2">
            <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-green-400 mb-6">About Prof. Omogunloye</h3>
                <div className="space-y-6 text-gray-300">
                  <p className="leading-relaxed">
                    Prof. Olusola Gabriel Omogunloye (O.G.) is the Head of the Department of Surveying and
                    Geoinformatics at the University of Lagos, where he serves as a distinguished Professor. His
                    expertise spans Geodesy, Engineering Surveying, Remote Sensing, and Geographic Information Systems
                    (GIS).
                  </p>

                  <div>
                    <h4 className="text-lg font-semibold text-green-400 mb-3">Research & Leadership</h4>
                    <p className="leading-relaxed">
                      He has led impactful research projects, including advanced modeling of traffic congestion across
                      Lagos State. His work demonstrates a commitment to applying geospatial technologies to solve
                      real-world urban and environmental challenges.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-green-400 mb-3">Areas of Expertise</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Geodesy</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Engineering Surveying</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Remote Sensing</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Geographic Information Systems (GIS)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
