import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send } from "lucide-react"

export default function ContactPage() {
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
            Contact Us
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl">
            Get in touch with the NISGS Consortium team. We're here to help with resources, alumni connections, and
            more.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-gradient-to-br from-black/80 to-green-900/20 border-green-500/30">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-green-400 mb-6">Send us a Message</h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">First Name</label>
                    <Input
                      className="bg-black/50 border-green-500/30 text-white focus:border-green-400"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Last Name</label>
                    <Input
                      className="bg-black/50 border-green-500/30 text-white focus:border-green-400"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <Input
                    type="email"
                    className="bg-black/50 border-green-500/30 text-white focus:border-green-400"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                  <Input
                    className="bg-black/50 border-green-500/30 text-white focus:border-green-400"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                  <Textarea
                    className="bg-black/50 border-green-500/30 text-white focus:border-green-400 min-h-32"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 hover:scale-105 transition-all duration-300">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-gradient-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Mail className="w-6 h-6 text-green-400 mr-3" />
                  <h3 className="text-lg font-semibold">Email</h3>
                </div>
                <p className="text-gray-300">info@nisgsconsortium.edu.ng</p>
                <p className="text-gray-300">alumni@nisgsconsortium.edu.ng</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Phone className="w-6 h-6 text-green-400 mr-3" />
                  <h3 className="text-lg font-semibold">Phone</h3>
                </div>
                <p className="text-gray-300">+234 803 123 4567</p>
                <p className="text-gray-300">+234 806 987 6543</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-green-400 mr-3" />
                  <h3 className="text-lg font-semibold">Address</h3>
                </div>
                <p className="text-gray-300">
                  NISGS Consortium
                  <br />
                  University of Lagos
                  <br />
                  Akoka, Lagos State
                  <br />
                  Nigeria
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-black/80 to-green-900/20 border-green-500/30">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-green-400 mr-3" />
                  <h3 className="text-lg font-semibold">Office Hours</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p>Monday - Friday: 8:00 AM - 5:00 PM</p>
                  <p>Saturday: 9:00 AM - 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
