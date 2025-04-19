
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Have a question or ready to start your project? Get in touch with our team.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Name
                      </label>
                      <Input id="name" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Email
                      </label>
                      <Input id="email" type="email" placeholder="john@example.com" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject
                    </label>
                    <Input id="subject" placeholder="How can we help you?" />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message
                    </label>
                    <Textarea id="message" placeholder="Tell us about your project..." className="min-h-[150px]" />
                  </div>
                  
                  <Button className="bg-agency-blue hover:bg-opacity-90 w-full md:w-auto px-8">
                    Send Message
                  </Button>
                </form>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-gray-200">
                    <CardContent className="p-6 flex">
                      <div className="mr-4 bg-blue-100 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-agency-blue" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Phone</h3>
                        <p className="text-gray-600">(555) 123-4567</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-gray-200">
                    <CardContent className="p-6 flex">
                      <div className="mr-4 bg-blue-100 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-agency-blue" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Email</h3>
                        <p className="text-gray-600">contact@devstudio.com</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-gray-200">
                    <CardContent className="p-6 flex">
                      <div className="mr-4 bg-blue-100 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-agency-blue" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Address</h3>
                        <p className="text-gray-600">123 Web Dev Street<br />San Francisco, CA 94103</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-gray-200">
                    <CardContent className="p-6 flex">
                      <div className="mr-4 bg-blue-100 p-3 rounded-full">
                        <Clock className="h-6 w-6 text-agency-blue" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Working Hours</h3>
                        <p className="text-gray-600">Mon - Fri: 9AM - 6PM<br />Weekends: Closed</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="mt-8 bg-white p-6 rounded-lg border border-gray-200">
                  <h3 className="text-xl font-bold mb-4">Frequently Asked Questions</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-agency-blue">How long does a typical project take?</h4>
                      <p className="text-gray-600 text-sm">Most projects take 4-8 weeks from start to finish, depending on complexity.</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-agency-blue">Do you offer website maintenance?</h4>
                      <p className="text-gray-600 text-sm">Yes, we offer ongoing maintenance packages to keep your site secure and up-to-date.</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-agency-blue">What's your payment structure?</h4>
                      <p className="text-gray-600 text-sm">We typically require a 50% deposit to begin work, with the remainder due upon project completion.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
