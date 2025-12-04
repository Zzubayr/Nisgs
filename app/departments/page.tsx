import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Users, Calendar, Award, BookOpen } from "lucide-react"

export default function DepartmentsPage() {
  const departments = [
    {
      name: "Surveying & Geoinformatics",
      code: "SVY",
      description: "Pioneering spatial sciences and geospatial technology for sustainable development",
      students: "450+",
      established: "1974",
      programs: ["B.Tech Surveying & Geoinformatics", "M.Tech GIS & Remote Sensing", "PhD Geospatial Sciences"],
      achievements: ["First GIS Lab in West Africa", "UNESCO Partnership", "50+ Research Publications"],
    },
    {
      name: "Computer Science",
      code: "CSC",
      description: "Advancing computational thinking and software innovation for the digital age",
      students: "680+",
      established: "1982",
      programs: ["B.Sc Computer Science", "M.Sc Software Engineering", "PhD Computer Science"],
      achievements: ["Google Developer Community", "Microsoft Partnership", "100+ Tech Startups"],
    },
    {
      name: "Mathematics",
      code: "MTH",
      description: "Building analytical foundations for scientific discovery and problem-solving",
      students: "320+",
      established: "1970",
      programs: ["B.Sc Mathematics", "M.Sc Applied Mathematics", "PhD Pure Mathematics"],
      achievements: ["International Math Olympiad", "Research Excellence Award", "Industry Partnerships"],
    },
    {
      name: "Statistics",
      code: "STA",
      description: "Transforming data into actionable insights for evidence-based decision making",
      students: "280+",
      established: "1985",
      programs: ["B.Sc Statistics", "M.Sc Biostatistics", "PhD Statistical Sciences"],
      achievements: ["Data Science Center", "Government Consultancy", "Research Impact Award"],
    },
    {
      name: "Physics",
      code: "PHY",
      description: "Exploring the fundamental laws of nature and their technological applications",
      students: "390+",
      established: "1968",
      programs: ["B.Sc Physics", "M.Sc Applied Physics", "PhD Theoretical Physics"],
      achievements: ["Modern Physics Lab", "International Collaborations", "Patent Innovations"],
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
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
            Our Departments
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Discover the five distinguished departments that form the backbone of our academic excellence and
            innovation.
          </p>
        </div>

        <div className="grid gap-8">
          {departments.map((dept, index) => (
            <Card
              key={index}
              className="bg-gradient-to-r from-black/80 to-green-900/20 border-green-500/30 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-500"
            >
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mr-4">
                        <span className="text-xl font-bold">{dept.code}</span>
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-green-400">{dept.name}</h2>
                        <p className="text-gray-400">Established {dept.established}</p>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6 text-lg">{dept.description}</p>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-green-400 mb-3">Academic Programs</h3>
                      <ul className="space-y-2">
                        {dept.programs.map((program, i) => (
                          <li key={i} className="flex items-center text-gray-300">
                            <BookOpen className="w-4 h-4 mr-2 text-green-400" />
                            {program}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-green-400 mb-3">Key Achievements</h3>
                      <ul className="space-y-2">
                        {dept.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-center text-gray-300">
                            <Award className="w-4 h-4 mr-2 text-green-400" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-green-900/20 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <Users className="w-6 h-6 text-green-400 mr-2" />
                        <span className="text-lg font-semibold">Current Students</span>
                      </div>
                      <div className="text-3xl font-bold text-green-400">{dept.students}</div>
                    </div>

                    <div className="bg-green-900/20 rounded-lg p-6">
                      <div className="flex items-center mb-4">
                        <Calendar className="w-6 h-6 text-green-400 mr-2" />
                        <span className="text-lg font-semibold">Established</span>
                      </div>
                      <div className="text-3xl font-bold text-green-400">{dept.established}</div>
                    </div>

                    <Link href={`/departments/${dept.code.toLowerCase()}`}>
                      <Button className="w-full bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                        Explore Department
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
