"use client"

import { useState, useEffect } from "react"
import {
  ChevronDown,
  Play,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Menu,
  X,
  ArrowRight,
  Download,
  Users,
  BookOpen,
  Award,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"

export default function NISGSConsortium() {
  const [activeTab, setActiveTab] = useState("past-questions")
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  // Scroll tracking for parallax effects
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Enhanced scroll reveal animation hook
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slideUp")
            entry.target.classList.remove("opacity-0", "translate-y-8")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = document.querySelectorAll(".scroll-reveal")
    elements.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-8", "transition-all", "duration-700")
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const tabs = [
    { id: "past-questions", label: "Past Questions", icon: BookOpen },
    { id: "video-tutorials", label: "Video Tutorials", icon: Play },
    { id: "textbooks", label: "Textbooks", icon: BookOpen },
    { id: "software-links", label: "Software Links", icon: ExternalLink },
    { id: "youtube-playlists", label: "YouTube Playlists", icon: Play },
  ]

  const departments = [
    {
      name: "Photogrammetry",
      code: "SVY 221",
      description: "Pioneering spatial sciences and geospatial technology",
      students: "45+",
      established: "1974",
    },
    {
      name: "Remote Sensing",
      code: "SVY 222",
      description: "Advancing computational thinking and software innovation",
      students: "680+",
      established: "1982",
    },
    {
      name: "Surveying And Geoinformatics",
      code: "SVY 301",
      description: "Building analytical foundations for scientific discovery",
      students: "320+",
      established: "1970",
    },
    {
      name: "Statistics",
      code: "STA",
      description: "Transforming data into actionable insights",
      students: "280+",
      established: "1985",
    },
    {
      name: "Physics",
      code: "PHY",
      description: "Exploring the fundamental laws of nature",
      students: "390+",
      established: "1968",
    },
  ]

  const galleryHighlights = [
    {
      title: "Foundation Ceremony",
      year: "1968",
      description: "Groundbreaking ceremony for the first academic building.",
      image: "/historical-university.png",
    },
    {
      title: "First Graduation",
      year: "1972",
      description: "Celebrating the first graduating class of 45 students.",
      image: "/university-event-thumbnail.png",
    },
    {
      title: "New Campus Opening",
      year: "1985",
      description: "Inauguration of the modern campus facilities.",
      image: "/historical-university.png",
    },
    {
      title: "Technology Integration",
      year: "1995",
      description: "First computer lab and internet connectivity.",
      image: "/university-event-thumbnail.png",
    },
    {
      title: "International Recognition",
      year: "2005",
      description: "Signing MOUs with international universities.",
      image: "/historical-university.png",
    },
    {
      title: "Modern Facilities",
      year: "2020",
      description: "New research labs and smart classrooms launched.",
      image: "/university-event-thumbnail.png",
    },
  ]

  const alumni = [
    {
      name: "Dr. Sarah Johnson",
      year: "2010",
      position: "Senior GIS Analyst at ESRI",
      image: "/professional-businesswoman.png",
      bio: "Leading innovative GIS solutions for urban planning and environmental monitoring across 15+ countries.",
      achievements: [
        "Published 25+ research papers",
        "Led $2M GIS infrastructure project",
        "UNESCO Geospatial Excellence Award 2023",
      ],
    },
    {
      name: "Prof. Michael Chen",
      year: "2008",
      position: "Professor of Geoinformatics",
      image: "/professional-man-academic.png",
      bio: "Published researcher in remote sensing and spatial analysis methodologies with global impact.",
      achievements: ["50+ peer-reviewed publications", "Director of Remote Sensing Lab", "IEEE Fellow 2022"],
    },
    {
      name: "Eng. Amara Okafor",
      year: "2012",
      position: "Lead Surveyor at Shell Nigeria",
      image: "/professional-woman-engineer.png",
      bio: "Specializing in offshore surveying and petroleum geoscience applications across West Africa.",
      achievements: ["Led 10+ offshore projects", "Safety Excellence Award 2021", "Mentor to 50+ junior engineers"],
    },
  ]

  const dignitaries = [
    {
      name: "Prof. Olusola Gabriel Omogunloye",
      role: "Head of Department",
      image: "/PROF-OG.jpg",
      link: "/dignitaries/hod",
      focus: "Surveying and Geoinformatics leadership",
    },
    {
      name: "Dr. Emmanuel Gbenga Ayodele",
      role: "Staff Advisor",
      image: "/AYODELE.jpg",
      link: "/dignitaries/staff-advisor",
      focus: "UAV mapping and intelligent transport systems",
    },
    {
      name: "Surv. Peter Evarie",
      role: "Distinguished Patron",
      image: "/EVARIE.jpg",
      link: "/dignitaries/surv-peter-evarie",
      focus: "Oil and gas surveying leadership",
    },
    {
      name: "Surv. Odeyemi Kazeem",
      role: "Distinguished Patron",
      image: "/KAZEEM.jpg",
      link: "/dignitaries/surv-odeyemi-kazeem",
      focus: "Mentorship and geoinformatics excellence",
    },
  ]

  const featuredCompanies = [
    {
      name: "G.O.S.L. Nigeria Limited",
      logo: "/gosl-logo.jpeg",
      blurb: "Offshore survey and support services for Nigeria's oil and gas sector.",
      link: "https://www.goslng.com/",
      ctaLabel: "Learn More",
    },
    {
      name: "OTIC Surveys",
      logo: "/otic-survey.jpg",
      blurb: "Full-service land surveying and digital mapping specialists in Lagos.",
      link: "https://oticsurveys.com/",
      ctaLabel: "Visit OTIC Surveys",
    },
    {
      name: "Compass Survey Limited",
      logo: "/compass-survey-limited.png",
      blurb: "Technology-driven marine and terrestrial survey solutions across Africa.",
      link: "/companies#compass-survey-limited",
      ctaLabel: "View Profile",
    },
  ]

  const resources = {
    "past-questions": [
      { title: "SVY 301 - Geodesy (2020-2023)", downloads: 1250, type: "PDF", size: "2.4 MB" },
      { title: "SVY 205 - Photogrammetry (2019-2023)", downloads: 980, type: "PDF", size: "3.1 MB" },
      { title: "SVY 403 - GIS Applications (2020-2023)", downloads: 1100, type: "PDF", size: "1.8 MB" },
      { title: "SVY 302 - Remote Sensing (2018-2023)", downloads: 890, type: "PDF", size: "2.7 MB" },
    ],
    "video-tutorials": [
      { title: "ArcGIS Pro Fundamentals", duration: "2:45:30", views: "12.5K", instructor: "Dr. Sarah Johnson" },
      { title: "QGIS Advanced Analysis", duration: "1:30:15", views: "8.2K", instructor: "Prof. Michael Chen" },
      { title: "AutoCAD Civil 3D Basics", duration: "3:20:45", views: "15.1K", instructor: "Eng. David Okon" },
      { title: "Python for GIS", duration: "4:15:20", views: "22.3K", instructor: "Dr. Lisa Wang" },
    ],
    textbooks: [
      { title: "Principles of Surveying", author: "Kavanagh & Mastin", edition: "6th Edition", year: "2023" },
      { title: "Geographic Information Systems", author: "Longley et al.", edition: "4th Edition", year: "2022" },
      {
        title: "Remote Sensing and Image Interpretation",
        author: "Lillesand & Kiefer",
        edition: "7th Edition",
        year: "2023",
      },
    ],
  }

  const navigationItems = [

    { name: "Home", href: "/" },
    { name: "Companies", href: "/companies" },
    { name: "Departments", href: "/departments" },
    { name: "Resources", href: "/resources" },
    { name: "Alumni", href: "/alumni" },
    { name: "Dignitaries", href: "/dignitaries"},
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth overflow-x-hidden">
      {/* Background SVG Patterns */}
      <div className="fixed inset-0 pointer-events-none">
        <svg className="absolute top-0 left-0 w-full h-full opacity-5" viewBox="0 0 1000 1000">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#004d26" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <svg className="absolute top-20 right-10 w-64 h-64 opacity-10" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="none" stroke="#004d26" strokeWidth="2" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="#004d26" strokeWidth="1" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="#004d26" strokeWidth="1" />
        </svg>

        <svg className="absolute bottom-20 left-10 w-48 h-48 opacity-10" viewBox="0 0 200 200">
          <polygon points="100,20 180,180 20,180" fill="none" stroke="#004d26" strokeWidth="2" />
          <polygon points="100,40 160,160 40,160" fill="none" stroke="#004d26" strokeWidth="1" />
        </svg>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-green-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-2xl font-bold bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent"
              >
                NISGS
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navigationItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-gray-300 hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-400 hover:text-white focus:outline-none focus:text-white"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-green-400 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background */}
        <div
          className="absolute inset-0 bg-linear-to-br from-black via-green-900/10 to-black"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        >
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-green-500/5 to-transparent animate-pulse"></div>
        </div>

        {/* Floating geometric shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
          <div
            className="absolute top-3/4 right-1/4 w-1 h-1 bg-green-300 rounded-full animate-ping"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="text-center z-10 px-4 max-w-5xl mx-auto">
          <div className="animate-fadeIn">
            <h1 className="text-6xl md:text-8xl font-bold mb-8 bg-linear-to-r from-white via-green-400 to-white bg-clip-text text-transparent leading-tight">
              NISGS
              <span className="block text-4xl md:text-5xl mt-4 text-green-400">Consortium</span>
            </h1>

            <p className="text-xl md:text-3xl mb-12 text-green-100 font-light max-w-3xl mx-auto leading-relaxed">
              Where Legacy Meets Innovation
              <span className="block text-lg md:text-xl mt-2 text-gray-400">
                A Digital Hub for Academic Excellence & Alumni Connection
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link href="/resources">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg rounded-full hover:scale-105 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 group">
                  Explore Resources
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </Link>

              <Link href="/alumni">
                <Button
                  variant="outline"
                  className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white px-8 py-4 text-lg rounded-full hover:scale-105 transition-all duration-300 bg-transparent"
                >
                  Meet Alumni
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">200+</div>
                <div className="text-sm text-gray-400">Alumni Worldwide</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">5+</div>
                <div className="text-sm text-gray-400">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">5</div>
                <div className="text-sm text-gray-400">Levels</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">100+</div>
                <div className="text-sm text-gray-400">Resources</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-green-400" />
        </div>
      </section>

      {/* Course Resources Section */}
      <section className="py-24 px-4 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Course Resources
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Access comprehensive study materials, past questions, and learning resources curated by our academic
              community
            </p>
          </div>

          {/* Enhanced Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {tabs.map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-6 py-4 rounded-xl transition-all duration-300 cursor-pointer group ${
                    activeTab === tab.id
                      ? "bg-linear-to-r from-green-600 to-green-700 text-white shadow-lg shadow-green-500/40 scale-105"
                      : "text-white hover:text-green-400 hover:bg-green-900/40 hover:scale-105"
                  }`}
                >
                  <IconComponent className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Enhanced Resource Content */}
          <div className="grid gap-6">
            {resources[activeTab as keyof typeof resources]?.map((resource, index) => (
              <Card
                key={index}
                className="bg-linear-to-r from-black/60 to-green-900/20 border-green-500/30 hover:bg-linear-to-r hover:from-green-900/40 hover:to-black/60 hover:scale-[1.02] hover:shadow-xl hover:shadow-green-500/20 transition-all duration-500 group"
              >
                <CardContent className="p-8">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                        {resource.title}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        {"downloads" in resource && (
                          <span className="flex items-center">
                            <Download className="w-4 h-4 mr-1" />
                            {resource.downloads} downloads
                          </span>
                        )}
                        {"duration" in resource && (
                          <span className="flex items-center">
                            <Play className="w-4 h-4 mr-1" />
                            {resource.duration}
                          </span>
                        )}
                        {"views" in resource && (
                          <span className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {resource.views} views
                          </span>
                        )}
                        {"author" in resource && <span>by {resource.author}</span>}
                        {"instructor" in resource && <span>by {resource.instructor}</span>}
                      </div>
                    </div>
                    <Link href={`/resources#${activeTab}`}>
                      <Button className="bg-green-600 hover:bg-green-700 hover:scale-110 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 group">
                        <ExternalLink className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                        Access
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Department Legacy Section */}
      <section className="py-24 px-4 bg-linear-to-b from-black to-green-900/10 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Department Legacy
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Discover the rich history and achievements of our five distinguished departments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <Link key={index} href={`/departments/${dept.code.toLowerCase()}`}>
                <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-500 cursor-pointer group h-full">
                  <CardContent className="p-8 text-center h-full flex flex-col">
                    <div className="w-20 h-20 bg-linear-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg group-hover:shadow-green-500/50 transition-all duration-300">
                      <span className="text-2xl font-bold">{dept.code}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-green-400 transition-colors duration-300">
                      {dept.name}
                    </h3>
                    <p className="text-gray-400 mb-6 flex-1">{dept.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <div className="text-green-400 font-semibold">{dept.students}</div>
                        <div className="text-gray-500">Students</div>
                      </div>
                      <div>
                        <div className="text-green-400 font-semibold">{dept.established}</div>
                        <div className="text-gray-500">Established</div>
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white transition-all duration-300 bg-transparent group-hover:scale-105"
                    >
                      Explore History
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Departmental Dignitaries */}
      <section className="py-24 px-4 bg-linear-to-b from-black to-green-900/10 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Departmental Dignitaries
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Meet the leaders and patrons steering the department&apos;s vision. Tap any profile to learn more about
              their impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dignitaries.map((person) => (
              <Link key={person.name} href={person.link}>
                <Card className="h-full bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/25 transition-all duration-500 hover:-translate-y-1">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-green-500/50"
                      />
                      <div>
                        <p className="text-sm text-green-300 font-semibold">{person.role}</p>
                        <h3 className="text-lg font-bold text-white">{person.name}</h3>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm flex-1">{person.focus}</p>
                    <Button className="mt-6 bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                      View Profile
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Companies */}
      <section className="py-24 px-4 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-10">
            <div>
              <h2 className="text-5xl font-bold mb-4 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
                Featured Companies
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl">
                Spotlight on partners delivering offshore, land, and marine surveying excellence across Nigeria and
                Africa.
              </p>
            </div>
            <Link href="/companies">
              <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                View Company Profiles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="bg-linear-to-r from-black/70 to-green-900/20 border border-green-500/30 rounded-2xl p-6">
            <div className="marquee">
              <div className="marquee-track">
                {[...featuredCompanies, ...featuredCompanies].map((company, index) => (
                  <a
                    key={`${company.name}-${index}-row1`}
                    href={company.link}
                    target={company.link.startsWith("http") ? "_blank" : undefined}
                    rel={company.link.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-xl border border-green-500/20 hover:border-green-400 transition-colors"
                  >
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="h-12 w-auto object-contain bg-white rounded-md p-2"
                    />
                    <div className="hidden sm:block">
                      <p className="text-white font-semibold">{company.name}</p>
                      <p className="text-sm text-gray-400">{company.blurb}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div className="marquee mt-6">
              <div className="marquee-track reverse">
                {[...featuredCompanies, ...featuredCompanies].map((company, index) => (
                  <a
                    key={`${company.name}-${index}-row2`}
                    href={company.link}
                    target={company.link.startsWith("http") ? "_blank" : undefined}
                    rel={company.link.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-xl border border-green-500/20 hover:border-green-400 transition-colors"
                  >
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className="h-12 w-auto object-contain bg-white rounded-md p-2"
                    />
                    <div className="hidden sm:block">
                      <p className="text-white font-semibold">{company.name}</p>
                      <p className="text-sm text-gray-400">{company.blurb}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Historical Image Gallery */}
      <section className="py-24 px-4 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Historical Gallery
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Journey through decades of academic excellence and memorable moments
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryHighlights.map((item, i) => (
              <Link key={item.title} href="/gallery">
                <div className="relative group cursor-pointer">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-80 object-cover rounded-xl hover:scale-105 hover:brightness-110 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="absolute bottom-6 left-6 text-white">
                      <p className="font-bold text-lg mb-1">{item.title}</p>
                      <p className="text-green-400 font-semibold mb-2">{item.year}</p>
                      <p className="text-sm text-gray-300">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300">
                    View Details
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Meet Your Alumni Section */}
      <section className="py-24 px-4 bg-linear-to-b from-black to-green-900/10 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Meet Your Alumni
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Connect with successful graduates making impact across the globe
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alumni.map((person, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <Card className="bg-linear-to-br from-black/80 to-green-900/20 border-green-500/30 hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105 transition-all duration-500 cursor-pointer group">
                    <CardContent className="p-8 text-center">
                      <div className="relative mb-6">
                        <img
                          src={person.image || "/placeholder.svg"}
                          alt={person.name}
                          className="w-32 h-32 rounded-full mx-auto object-cover group-hover:brightness-110 transition-all duration-300 border-4 border-green-500/30 group-hover:border-green-400"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-green-600 rounded-full p-2">
                          <Award className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-green-400 transition-colors duration-300">
                        {person.name}
                      </h3>
                      <p className="text-green-400 mb-2 font-semibold">Class of {person.year}</p>
                      <p className="text-sm text-gray-300 mb-4">{person.position}</p>
                      <Button
                        variant="outline"
                        className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white transition-all duration-300 bg-transparent"
                      >
                        View Profile
                      </Button>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="bg-linear-to-br from-black to-green-900/20 border-green-500 max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl text-green-400 mb-4">{person.name}</DialogTitle>
                  </DialogHeader>
                  <div className="text-white">
                    <div className="flex flex-col md:flex-row gap-6">
                      <img
                        src={person.image || "/placeholder.svg"}
                        alt={person.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-green-500/30 mx-auto md:mx-0"
                      />
                      <div className="flex-1">
                        <p className="mb-2">
                          <strong className="text-green-400">Position:</strong> {person.position}
                        </p>
                        <p className="mb-4">
                          <strong className="text-green-400">Graduation Year:</strong> {person.year}
                        </p>
                        <p className="text-gray-300 mb-6">{person.bio}</p>

                        <div>
                          <h4 className="text-green-400 font-semibold mb-3">Key Achievements:</h4>
                          <ul className="space-y-2">
                            {person.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start">
                                <Award className="w-4 h-4 text-green-400 mr-2 mt-0.5 shrink-0" />
                                <span className="text-gray-300">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/alumni">
              <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 px-8 py-4 text-lg">
                View All Alumni
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Embedded Media Section */}
      <section className="py-24 px-4 scroll-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
              Featured Media
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Experience our community through videos, events, and special moments
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <img
                src="/university-event-thumbnail.png"
                alt="Featured Video"
                className="w-full h-80 object-cover rounded-2xl hover:scale-105 hover:shadow-2xl hover:shadow-green-500/40 transition-all duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl group-hover:bg-black/20 transition-all duration-300">
                <Link href="/media/anniversary-celebration">
                  <Button className="bg-green-600/90 hover:bg-green-600 hover:scale-125 transition-all duration-300 rounded-full p-6 group">
                    <Play className="w-10 h-10" />
                  </Button>
                </Link>
              </div>
              <div className="absolute bottom-4 left-4 bg-black/80 rounded-lg p-3">
                <div className="flex items-center text-white text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-green-400" />
                  50th Anniversary Special
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-bold mb-4">Department Anniversary Celebration</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Join us as we celebrate 50 years of excellence in surveying and geoinformatics education. This special
                event features inspiring alumni testimonials, remarkable faculty achievements, and an exciting glimpse
                into our innovative future.
              </p>

              <div className="grid grid-cols-2 gap-4 py-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">2.5M+</div>
                  <div className="text-sm text-gray-400">Total Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">45min</div>
                  <div className="text-sm text-gray-400">Duration</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/media/anniversary-celebration">
                  <Button className="bg-green-600 hover:bg-green-700 hover:scale-105 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 flex-1">
                    <Play className="w-4 h-4 mr-2" />
                    Watch Full Event
                  </Button>
                </Link>
                <Link href="/media">
                  <Button
                    variant="outline"
                    className="border-green-500 text-green-400 hover:bg-green-600 hover:text-white transition-all duration-300 bg-transparent flex-1"
                  >
                    More Videos
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-linear-to-t from-green-900/20 to-black border-t border-green-500/30 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="lg:col-span-2">
              <h3 className="text-3xl font-bold mb-4 bg-linear-to-r from-white to-green-400 bg-clip-text text-transparent">
                NISGS Consortium
              </h3>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Preserving our legacy, building our future. Connect with fellow alumni, access valuable resources, and
                be part of a community that continues to shape the world through innovation and excellence.
              </p>
              <div className="flex space-x-4">
                <Link
                  href="/social/twitter"
                  className="text-gray-300 hover:text-green-400 hover:scale-125 transition-all duration-300"
                >
                  <Twitter className="w-6 h-6" />
                </Link>
                <Link
                  href="/social/linkedin"
                  className="text-gray-300 hover:text-green-400 hover:scale-125 transition-all duration-300"
                >
                  <Linkedin className="w-6 h-6" />
                </Link>
                <Link
                  href="/social/github"
                  className="text-gray-300 hover:text-green-400 hover:scale-125 transition-all duration-300"
                >
                  <Github className="w-6 h-6" />
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-green-400 hover:scale-125 transition-all duration-300"
                >
                  <Mail className="w-6 h-6" />
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-6 text-green-400 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { name: "About Us", href: "/about" },
                  { name: "Alumni Directory", href: "/alumni" },
                  { name: "Resources", href: "/resources" },
                  { name: "Departments", href: "/departments" },
                  { name: "Gallery", href: "/gallery" },
                  { name: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-green-400 hover:underline transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-6 text-green-400 text-lg">Resources</h4>
              <ul className="space-y-3">
                {[
                  { name: "Past Questions", href: "/resources/past-questions" },
                  { name: "Video Tutorials", href: "/resources/video-tutorials" },
                  { name: "Textbooks", href: "/resources/textbooks" },
                  { name: "Software Links", href: "/resources/software-links" },
                  { name: "Career Center", href: "/career" },
                  { name: "Support", href: "/support" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-green-400 hover:underline transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-green-500/30 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">&copy; 2024 NISGS Consortium. All rights reserved.</p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-green-400 transition-colors duration-300">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
