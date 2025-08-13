import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users, Award, Building2, Cpu, Zap, Cog, Beaker, Phone, Mail, MapPin, Star, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

export default function EngineeringCollegeLanding() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">TechVantage Engineering College</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#programs" className="text-sm font-medium hover:text-blue-600 transition-colors">Programs</Link>
            <Link href="#facilities" className="text-sm font-medium hover:text-blue-600 transition-colors">Facilities</Link>
            <Link href="#placements" className="text-sm font-medium hover:text-blue-600 transition-colors">Placements</Link>
            <Link href="#contact" className="text-sm font-medium hover:text-blue-600 transition-colors">Contact</Link>
          </nav>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Apply Now
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-blue-50 via-white to-orange-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <Badge className="w-fit bg-blue-100 text-blue-800 hover:bg-blue-100">
                    🏆 Ranked #1 Engineering College in the Region
                  </Badge>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-gray-900">
                    Shape Your Future in <span className="text-blue-600">Engineering Excellence</span>
                  </h1>
                  <p className="max-w-[600px] text-gray-600 md:text-xl">
                    Join 50,000+ successful engineers who started their journey at TechVantage. 
                    World-class faculty, cutting-edge labs, and 98% placement record.
                  </p>
                </div>
                
                {/* Lead Capture Form */}
                <Card className="w-full max-w-md border-2 border-orange-200 shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg text-gray-900">Get Admission Information</CardTitle>
                    <CardDescription>Download our brochure and get a callback from our counselor</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <Input placeholder="First Name" className="border-gray-300" />
                      <Input placeholder="Last Name" className="border-gray-300" />
                    </div>
                    <Input type="email" placeholder="Email Address" className="border-gray-300" />
                    <Input type="tel" placeholder="Phone Number" className="border-gray-300" />
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Select Engineering Branch</option>
                      <option>Computer Science Engineering</option>
                      <option>Mechanical Engineering</option>
                      <option>Electrical Engineering</option>
                      <option>Civil Engineering</option>
                      <option>Electronics & Communication</option>
                      <option>Chemical Engineering</option>
                    </select>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold">
                      Get Free Brochure & Callback
                    </Button>
                    <p className="text-xs text-gray-500 text-center">
                      By submitting, you agree to our Terms & Privacy Policy
                    </p>
                  </CardContent>
                </Card>
              </div>
              
              <div className="flex items-center justify-center">
                <Image
                  src="/placeholder-x91dm.png"
                  width="600"
                  height="600"
                  alt="TechVantage Engineering College Campus"
                  className="aspect-square overflow-hidden rounded-xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 bg-gray-900 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-orange-400">50,000+</div>
                <div className="text-sm text-gray-300">Alumni Worldwide</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-blue-400">98%</div>
                <div className="text-sm text-gray-300">Placement Rate</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-green-400">₹12.5L</div>
                <div className="text-sm text-gray-300">Average Package</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-purple-400">200+</div>
                <div className="text-sm text-gray-300">Industry Partners</div>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Programs */}
        <section id="programs" className="w-full py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Choose Your Engineering Path
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our industry-aligned programs designed to make you job-ready from day one
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Cpu className="h-8 w-8 text-blue-600" />,
                  title: "Computer Science Engineering",
                  description: "AI, Machine Learning, Full-Stack Development, Cybersecurity",
                  package: "₹15.2L avg package",
                  companies: "Google, Microsoft, Amazon"
                },
                {
                  icon: <Cog className="h-8 w-8 text-orange-600" />,
                  title: "Mechanical Engineering",
                  description: "Robotics, Automotive, Manufacturing, Design Engineering",
                  package: "₹11.8L avg package",
                  companies: "Tesla, BMW, Tata Motors"
                },
                {
                  icon: <Zap className="h-8 w-8 text-yellow-600" />,
                  title: "Electrical Engineering",
                  description: "Power Systems, Renewable Energy, IoT, Smart Grids",
                  package: "₹12.5L avg package",
                  companies: "Siemens, GE, ABB"
                },
                {
                  icon: <Building2 className="h-8 w-8 text-green-600" />,
                  title: "Civil Engineering",
                  description: "Smart Cities, Sustainable Construction, Infrastructure",
                  package: "₹10.2L avg package",
                  companies: "L&T, DLF, Godrej"
                },
                {
                  icon: <Beaker className="h-8 w-8 text-purple-600" />,
                  title: "Chemical Engineering",
                  description: "Process Engineering, Pharmaceuticals, Petrochemicals",
                  package: "₹13.1L avg package",
                  companies: "Reliance, ONGC, Dr. Reddy's"
                },
                {
                  icon: <Users className="h-8 w-8 text-red-600" />,
                  title: "Electronics & Communication",
                  description: "5G Technology, VLSI Design, Embedded Systems",
                  package: "₹12.8L avg package",
                  companies: "Qualcomm, Intel, Samsung"
                }
              ].map((program, index) => (
                <Card key={index} className="border-2 hover:border-blue-200 transition-colors hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      {program.icon}
                      <CardTitle className="text-lg">{program.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-gray-600">{program.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm font-semibold text-green-600">{program.package}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        <strong>Top Recruiters:</strong> {program.companies}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-4 border-blue-600 text-blue-600 hover:bg-blue-50">
                      Learn More <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="w-full py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Why 50,000+ Students Choose TechVantage
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Award className="h-12 w-12 text-blue-600" />,
                  title: "Industry-Ready Curriculum",
                  description: "Curriculum designed with industry experts. Live projects, internships, and hands-on training."
                },
                {
                  icon: <Users className="h-12 w-12 text-orange-600" />,
                  title: "Expert Faculty",
                  description: "Learn from IIT/NIT alumni and industry professionals with 15+ years experience."
                },
                {
                  icon: <Building2 className="h-12 w-12 text-green-600" />,
                  title: "World-Class Infrastructure",
                  description: "State-of-the-art labs, modern classrooms, and 24/7 library with digital resources."
                },
                {
                  icon: <TrendingUp className="h-12 w-12 text-purple-600" />,
                  title: "Guaranteed Placements",
                  description: "98% placement record with dedicated placement cell and career guidance."
                },
                {
                  icon: <CheckCircle className="h-12 w-12 text-red-600" />,
                  title: "Industry Partnerships",
                  description: "Partnerships with 200+ companies including Google, Microsoft, Tesla, and more."
                },
                {
                  icon: <Star className="h-12 w-12 text-yellow-600" />,
                  title: "Research Excellence",
                  description: "Published 500+ research papers. Students get opportunities in cutting-edge research."
                }
              ].map((feature, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="flex justify-center">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="w-full py-16">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Success Stories from Our Alumni
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Priya Sharma",
                  role: "Software Engineer at Google",
                  package: "₹45L CTC",
                  image: "/indian-woman-engineer.png",
                  quote: "TechVantage gave me the perfect foundation. The faculty's guidance and industry exposure helped me land my dream job at Google."
                },
                {
                  name: "Rahul Patel",
                  role: "Mechanical Engineer at Tesla",
                  package: "₹38L CTC",
                  image: "/placeholder-pkjm0.png",
                  quote: "The hands-on projects and research opportunities at TechVantage prepared me for the challenges at Tesla. Grateful for the journey!"
                },
                {
                  name: "Ananya Singh",
                  role: "Data Scientist at Microsoft",
                  package: "₹42L CTC",
                  image: "/professional-indian-woman-data-scientist.png",
                  quote: "From classroom to Microsoft - TechVantage's AI/ML curriculum and placement support made this transition seamless."
                }
              ].map((testimonial, index) => (
                <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center space-x-4">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        width="60"
                        height="60"
                        alt={testimonial.name}
                        className="rounded-full"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                        <p className="text-sm font-semibold text-green-600">{testimonial.package}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 italic">"{testimonial.quote}"</p>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 bg-gradient-to-r from-blue-600 to-orange-600 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Ready to Start Your Engineering Journey?
                </h2>
                <p className="text-xl opacity-90">
                  Join thousands of successful engineers. Limited seats available for 2024 batch.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                    Download Brochure
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold">
                    Schedule Campus Visit
                  </Button>
                </div>
              </div>
              
              {/* Second Lead Capture Form */}
              <Card className="bg-white text-gray-900">
                <CardHeader>
                  <CardTitle className="text-xl">Get Instant Admission Details</CardTitle>
                  <CardDescription>Speak with our admission counselor within 2 hours</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input placeholder="Your Name" />
                  <Input type="email" placeholder="Email Address" />
                  <Input type="tel" placeholder="Phone Number" />
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                    <option>Preferred Engineering Branch</option>
                    <option>Computer Science Engineering</option>
                    <option>Mechanical Engineering</option>
                    <option>Electrical Engineering</option>
                    <option>Civil Engineering</option>
                    <option>Electronics & Communication</option>
                    <option>Chemical Engineering</option>
                  </select>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold">
                    Get Admission Details Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-16 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Visit Our Campus or Get in Touch
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Campus Address</h4>
                    <p className="text-gray-600">TechVantage Engineering College<br />Knowledge Park, Sector 125<br />Noida, UP 201313</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Admission Helpline</h4>
                    <p className="text-gray-600">+91-9876543210<br />+91-9876543211</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">admissions@techvantage.edu.in<br />info@techvantage.edu.in</p>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Schedule a Campus Visit</CardTitle>
                    <CardDescription>Experience our world-class facilities firsthand</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input placeholder="Student Name" />
                      <Input placeholder="Parent Name" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input type="email" placeholder="Email Address" />
                      <Input type="tel" placeholder="Phone Number" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input type="date" placeholder="Preferred Visit Date" />
                      <select className="px-3 py-2 border border-gray-300 rounded-md">
                        <option>Preferred Time</option>
                        <option>10:00 AM - 12:00 PM</option>
                        <option>2:00 PM - 4:00 PM</option>
                        <option>4:00 PM - 6:00 PM</option>
                      </select>
                    </div>
                    <textarea 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md" 
                      rows={3} 
                      placeholder="Any specific questions or areas you'd like to explore?"
                    ></textarea>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                      Schedule Campus Visit
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-8 bg-gray-900 text-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-6 w-6 text-blue-400" />
                <span className="font-bold">TechVantage Engineering</span>
              </div>
              <p className="text-gray-400 text-sm">
                Shaping the future of engineering education with excellence, innovation, and industry partnerships.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link href="#" className="block text-gray-400 hover:text-white">Admissions</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Programs</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Placements</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Campus Life</Link>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Resources</h4>
              <div className="space-y-2 text-sm">
                <Link href="#" className="block text-gray-400 hover:text-white">Brochure</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Fee Structure</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Scholarships</Link>
                <Link href="#" className="block text-gray-400 hover:text-white">Virtual Tour</Link>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Admission Helpline:</p>
                <p className="text-white font-semibold">+91-9876543210</p>
                <p>admissions@techvantage.edu.in</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 TechVantage Engineering College. All rights reserved. | AICTE Approved | NAAC A+ Accredited</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
