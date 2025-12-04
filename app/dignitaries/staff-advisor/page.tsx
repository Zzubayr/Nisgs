import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Award, Briefcase, GraduationCap } from "lucide-react"

export default function StaffAdvisorProfilePage() {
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
                    src="/AYODELE.jpg"
                    alt="Dr. Emmanuel Gbenga Ayodele"
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-green-500/30"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-green-400 mb-2">Dr. Emmanuel Gbenga Ayodele</h2>
                <p className="text-green-300 font-semibold mb-4">Staff Adviser</p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Senior Lecturer</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">Department of Surveying and Geoinformatics</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                    <span className="text-gray-300">NISGS UNILAG Chapter Adviser</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Full Bio */}
          <div className="md:col-span-2">
            <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-green-400 mb-6">About Dr. Ayodele</h3>
                <div className="space-y-6 text-gray-300">
                  <p className="leading-relaxed">
                    Dr. Emmanuel Gbenga Ayodele is a Senior Lecturer in the Department of Surveying and Geoinformatics
                    at the University of Lagos and the Staff Adviser for the NISGS UNILAG Chapter. He holds a Ph.D. from
                    Newcastle University, where his research focused on using Bluetooth wireless communication for
                    intelligent traffic monitoring.
                  </p>

                  <div>
                    <h4 className="text-lg font-semibold text-green-400 mb-3">Research & Expertise</h4>
                    <p className="leading-relaxed">
                      His work spans intelligent transport systems, UAV mapping, geospatial modelling, and sustainable
                      transport solutions. Guided by his principle of Service with Integrity, Dr. Ayodele has
                      contributed to notable national geospatial and hydrographic projects, advancing modern geomatics
                      practice in Nigeria.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-green-400 mb-3">Research Areas</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Intelligent Transport Systems</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>UAV Mapping & Aerial Surveys</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Geospatial Modelling</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Award className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                        <span>Sustainable Transport Solutions</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-green-500/20">
                    <p className="text-sm italic text-green-300">Guided by his principle of Service with Integrity</p>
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
