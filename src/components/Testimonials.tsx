
import React from "react";
import { Card, CardContent } from "./ui/card";

const testimonials = [
  {
    name: "John Smith",
    role: "CEO, TechCorp",
    content: "DevStudio transformed our online presence. Their transparent pricing meant no surprises, and the results have been outstanding. Our conversions increased by 150% since launch!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Sarah Johnson",
    role: "Marketing Director, GrowthBrand",
    content: "Working with DevStudio was refreshing. They clearly explained our options and delivered a WordPress site that exceeded expectations. The ROI has been incredible with a 200% increase in leads.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Michael Wang",
    role: "Founder, StartupPro",
    content: "As a startup, we needed a powerful site without breaking the bank. DevStudio's pricing was clear and their Next.js implementation was flawless. We've seen a 85% improvement in page load speeds.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. See the results we've delivered for our clients.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <Card key={idx} className="border-gray-200 hover-scale">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="h-12 w-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="mb-4">
                  {Array(5).fill(null).map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-700">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-6 md:mb-0">
              <h3 className="text-2xl font-bold mb-4">Ready to see results like these?</h3>
              <p className="text-gray-600 mb-6">
                Join our successful clients who have transformed their online presence and achieved remarkable ROI.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-agency-blue mr-2">150%</span>
                  <span className="text-sm text-gray-600">Average Conversion<br/>Increase</span>
                </div>
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-agency-blue mr-2">5x</span>
                  <span className="text-sm text-gray-600">Return on<br/>Investment</span>
                </div>
                <div className="flex items-center">
                  <span className="text-3xl font-bold text-agency-blue mr-2">98%</span>
                  <span className="text-sm text-gray-600">Client<br/>Satisfaction</span>
                </div>
              </div>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold mb-4">Our client, TechCorp, increased their:</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-agency-green mr-2">✓</span>
                    <span>Monthly leads by <strong>210%</strong> after redesign</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-agency-green mr-2">✓</span>
                    <span>Page load speed by <strong>85%</strong> after optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-agency-green mr-2">✓</span>
                    <span>Mobile conversions by <strong>120%</strong> with responsive design</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
