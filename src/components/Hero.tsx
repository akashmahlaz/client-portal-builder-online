
import React from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="gradient-text">Get Your Dream Website:</span>
            <br />
            <span className="text-gray-800">Transparent Pricing, Expert Delivery</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            From simple landing pages to complex web applications, we deliver exceptional web experiences with clear pricing and no hidden fees.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Link to="/start-project">
              <Button size="lg" className="bg-agency-orange hover:bg-opacity-90 text-white text-lg px-8 py-6">
                Start Your Project in 3 Clicks
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="border-agency-blue text-agency-blue hover:bg-agency-blue hover:text-white text-lg px-8 py-6">
                View Pricing
              </Button>
            </Link>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold gradient-text">150+</div>
              <div className="text-gray-600 mt-2">Projects Completed</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold gradient-text">98%</div>
              <div className="text-gray-600 mt-2">Client Satisfaction</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold gradient-text">14+</div>
              <div className="text-gray-600 mt-2">Years Experience</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl font-bold gradient-text">24/7</div>
              <div className="text-gray-600 mt-2">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
