
import React from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-agency-blue to-blue-700 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl opacity-90 mb-8">
            Get started today with our transparent pricing and expert team. Your dream website is just a few clicks away.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/start-project">
              <Button size="lg" className="bg-agency-orange hover:bg-opacity-90 text-white text-lg px-8 py-6">
                Start Your Project Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-agency-blue text-lg px-8 py-6">
                Contact Our Team
              </Button>
            </Link>
          </div>
          <p className="text-sm mt-8 opacity-80">
            No commitment required. Get a free consultation and quote.
          </p>
          <div className="mt-8 flex justify-center space-x-12">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold">24hr</div>
              <div className="text-sm opacity-80">Response Time</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm opacity-80">Satisfaction Guarantee</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold">0</div>
              <div className="text-sm opacity-80">Hidden Fees</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
