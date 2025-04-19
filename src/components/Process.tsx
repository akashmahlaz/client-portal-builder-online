
import React from "react";
import { CheckIcon } from "lucide-react";

const ProcessStep = ({ number, title, description }: { number: number; title: string; description: string }) => (
  <div className="relative pl-12 pb-8 animate-fade-in" style={{ animationDelay: `${number * 0.15}s` }}>
    <div className="absolute left-0 top-0 bg-agency-blue text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
      {number}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
    {number < 5 && (
      <div className="absolute left-4 top-10 h-full border-l-2 border-dashed border-gray-300"></div>
    )}
  </div>
);

const Process = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Simple Process</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We make building your website straightforward and transparent from start to finish.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <ProcessStep 
              number={1} 
              title="Project Discovery" 
              description="We start with understanding your business goals, target audience, and website requirements through our simple questionnaire."
            />
            <ProcessStep 
              number={2} 
              title="Proposal & Agreement" 
              description="Based on your needs, we provide a clear proposal with transparent pricing and timeline. No hidden fees or surprises."
            />
            <ProcessStep 
              number={3} 
              title="Design & Development" 
              description="Our team creates a custom design and builds your website according to the approved specifications."
            />
            <ProcessStep 
              number={4} 
              title="Review & Refinement" 
              description="You get to review the website and request revisions until everything meets your expectations."
            />
            <ProcessStep 
              number={5} 
              title="Launch & Support" 
              description="We launch your website and provide ongoing support to ensure everything runs smoothly."
            />
          </div>
          
          <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <h3 className="text-2xl font-bold mb-6">Why Our Process Works</h3>
            
            <div className="space-y-4">
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <CheckIcon className="h-5 w-5 text-agency-green" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-semibold">Complete Transparency</h4>
                  <p className="text-gray-600">No hidden fees or surprise costs. You'll know exactly what you're getting and for how much.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <CheckIcon className="h-5 w-5 text-agency-green" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-semibold">Constant Communication</h4>
                  <p className="text-gray-600">Regular updates and easy access to our team throughout the project.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <CheckIcon className="h-5 w-5 text-agency-green" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-semibold">Client-Driven Approach</h4>
                  <p className="text-gray-600">Your feedback shapes the project from start to finish. We prioritize your satisfaction.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <CheckIcon className="h-5 w-5 text-agency-green" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-semibold">Expertise You Can Trust</h4>
                  <p className="text-gray-600">Our experienced team follows industry best practices to deliver exceptional results.</p>
                </div>
              </div>
              
              <div className="flex">
                <div className="flex-shrink-0 mt-1">
                  <CheckIcon className="h-5 w-5 text-agency-green" />
                </div>
                <div className="ml-3">
                  <h4 className="text-lg font-semibold">Long-term Partnership</h4>
                  <p className="text-gray-600">We're invested in your long-term success, not just the initial project.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-start">
                <div className="flex-shrink-0 bg-agency-blue rounded-full p-2">
                  <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-gray-700">
                    <strong>Did you know?</strong> 94% of our clients report that our transparent process was a major factor in choosing our services over competitors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
