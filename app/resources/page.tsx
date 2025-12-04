import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Download, Play, BookOpen, ExternalLink, Users } from "lucide-react"

export default function ResourcesPage() {
  const resourceCategories = [
    {
      id: "past-questions",
      title: "Past Questions",
      icon: BookOpen,
      description: "Access comprehensive collection of past examination questions",
      items: [
        { title: "SVY 301 - Geodesy (2020-2023)", downloads: 1250, type: "PDF", size: "2.4 MB" },
        { title: "SVY 205 - Photogrammetry (2019-2023)", downloads: 980, type: "PDF", size: "3.1 MB" },
        { title: "SVY 403 - GIS Applications (2020-2023)", downloads: 1100, type: "PDF", size: "1.8 MB" },
        { title: "SVY 302 - Remote Sensing (2018-2023)", downloads: 890, type: "PDF", size: "2.7 MB" },
      ],
    },
    {
      id: "video-tutorials",
      title: "Video Tutorials",
      icon: Play,
      description: "Learn from expert-led video tutorials and lectures",
      items: [
        { title: "ArcGIS Pro Fundamentals", duration: "2:45:30", views: "12.5K", instructor: "Dr. Sarah Johnson" },
        { title: "QGIS Advanced Analysis", duration: "1:30:15", views: "8.2K", instructor: "Prof. Michael Chen" },
        { title: "AutoCAD Civil 3D Basics", duration: "3:20:45", views: "15.1K", instructor: "Eng. David Okon" },
        { title: "Python for GIS", duration: "4:15:20", views: "22.3K", instructor: "Dr. Lisa Wang" },
      ],
    },
    {
      id: "textbooks",
      title: "Textbooks",
      icon: BookOpen,
      description: "Essential textbooks and reference materials",
      items: [
        { title: "Principles of Surveying", author: "Kavanagh & Mastin", edition: "6th Edition", year: "2023" },
        { title: "Geographic Information Systems", author: "Longley et al.", edition: "4th Edition", year: "2022" },
        {
          title: "Remote Sensing and Image Interpretation",
          author: "Lillesand & Kiefer",
          edition: "7th Edition",
          year: "2023",
        },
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

          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Academic Resources
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Access comprehensive study materials, past questions, and learning resources curated by our academic
            community.
          </p>
        </div>

        <div className="space-y-16">
          {resourceCategories.map((category) => {
            const IconComponent = category.icon
            return (
              <section key={category.id} id={category.id}>
                <div className="flex items-center mb-8">
                  <IconComponent className="w-8 h-8 text-green-400 mr-4" />
                  <div>
                    <h2 className="text-3xl font-bold text-green-400">{category.title}</h2>
                    <p className="text-gray-400">{category.description}</p>
                  </div>
                </div>

                <div className="grid gap-6">
                  {category.items.map((item, index) => (
                    <Card
                      key={index}
                      className="bg-gradient-to-r from-black/60 to-green-900/20 border-green-500/30 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-500"
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-center">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                              {"downloads" in item && (
                                <span className="flex items-center">
                                  <Download className="w-4 h-4 mr-1" />
                                  {item.downloads} downloads
                                </span>
                              )}
                              {"duration" in item && (
                                <span className="flex items-center">
                                  <Play className="w-4 h-4 mr-1" />
                                  {item.duration}
                                </span>
                              )}
                              {"views" in item && (
                                <span className="flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {item.views} views
                                </span>
                              )}
                              {"author" in item && <span>by {item.author}</span>}
                              {"instructor" in item && <span>by {item.instructor}</span>}
                              {"size" in item && <span>{item.size}</span>}
                              {"edition" in item && <span>{item.edition}</span>}
                            </div>
                          </div>
                          <Button
                            asChild
                            className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300"
                          >
                            <Link href="/contact">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Request Access
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}
