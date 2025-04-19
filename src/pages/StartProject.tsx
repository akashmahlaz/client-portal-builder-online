
import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, CheckIcon } from "lucide-react";

const StartProject = () => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  
  const nextStep = () => {
    setStep(step + 1);
    window.scrollTo(0, 0);
  };
  
  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-4">Start Your Project</h1>
              <p className="text-gray-600">
                Tell us about your project and we'll help you bring it to life.
              </p>
            </div>
            
            <div className="mb-8">
              <div className="flex justify-between items-center">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div 
                      className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                        step === i ? 'bg-agency-blue text-white' : 
                        step > i ? 'bg-agency-green text-white' : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {step > i ? <CheckIcon className="h-5 w-5" /> : i}
                    </div>
                    <span className={`text-sm ${step >= i ? 'text-gray-900' : 'text-gray-400'}`}>
                      {i === 1 ? 'Project Details' : i === 2 ? 'Your Information' : 'Confirmation'}
                    </span>
                  </div>
                ))}
                <div className="absolute left-0 right-0 flex justify-center">
                  <div className="hidden sm:block h-0.5 bg-gray-200 w-2/3 absolute top-5 -z-10"></div>
                </div>
              </div>
            </div>
            
            <Card className="border-gray-200">
              <CardContent className="p-8">
                {step === 1 && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Project Details</h2>
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4">What type of website do you need?</h3>
                      <RadioGroup 
                        value={projectType || ""} 
                        onValueChange={setProjectType}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                      >
                        {['Business Website', 'E-commerce', 'Blog', 'Portfolio', 'Web Application', 'Landing Page'].map((type) => (
                          <div key={type} className="flex items-center space-x-2">
                            <RadioGroupItem value={type} id={type.replace(' ', '-')} />
                            <Label htmlFor={type.replace(' ', '-')}>{type}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4">What's your budget range?</h3>
                      <RadioGroup 
                        value={budget || ""} 
                        onValueChange={setBudget}
                        className="space-y-3"
                      >
                        {['$1,000 - $5,000', '$5,000 - $10,000', '$10,000 - $25,000', '$25,000+', 'Not sure yet'].map((range) => (
                          <div key={range} className="flex items-center space-x-2">
                            <RadioGroupItem value={range} id={range.replace(/[^a-zA-Z0-9]/g, '-')} />
                            <Label htmlFor={range.replace(/[^a-zA-Z0-9]/g, '-')}>{range}</Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                    
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4">Tell us more about your project</h3>
                      <Textarea 
                        placeholder="Describe your project goals, features you need, and any specific requirements..." 
                        className="min-h-[150px]"
                      />
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        onClick={nextStep} 
                        className="bg-agency-blue hover:bg-opacity-90 px-6"
                      >
                        Next Step <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
                
                {step === 2 && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Your Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                          First Name
                        </label>
                        <Input id="firstName" placeholder="John" />
                      </div>
                      
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name
                        </label>
                        <Input id="lastName" placeholder="Doe" />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <Input id="phone" placeholder="(555) 123-4567" />
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company Name (optional)
                      </label>
                      <Input id="company" placeholder="Your Company LLC" />
                    </div>
                    
                    <div className="mb-8">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="newsletter" />
                        <label
                          htmlFor="newsletter"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Subscribe to our newsletter for tips and industry updates
                        </label>
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button 
                        onClick={prevStep} 
                        variant="outline" 
                        className="border-gray-300"
                      >
                        Back
                      </Button>
                      <Button 
                        onClick={nextStep} 
                        className="bg-agency-blue hover:bg-opacity-90 px-6"
                      >
                        Next Step <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
                
                {step === 3 && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Almost Done!</h2>
                    
                    <div className="bg-gray-50 p-6 rounded-lg mb-8">
                      <h3 className="text-lg font-semibold mb-4">Project Summary</h3>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Project Type:</span>
                          <span className="font-medium">{projectType || "Not specified"}</span>
                        </div>
                        
                        <div className="flex justify-between">
                          <span className="text-gray-600">Budget Range:</span>
                          <span className="font-medium">{budget || "Not specified"}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <label
                          htmlFor="terms"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          I agree to the <a href="/terms" className="text-agency-blue hover:underline">Terms of Service</a> and <a href="/privacy" className="text-agency-blue hover:underline">Privacy Policy</a>
                        </label>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 mb-8">
                      <h3 className="text-lg font-semibold mb-2">What happens next?</h3>
                      <p className="text-gray-600">
                        Our team will review your project details and get back to you within 24 hours to discuss next steps and provide a custom quote.
                      </p>
                    </div>
                    
                    <div className="flex justify-between">
                      <Button 
                        onClick={prevStep} 
                        variant="outline" 
                        className="border-gray-300"
                      >
                        Back
                      </Button>
                      <Button 
                        className="bg-agency-orange hover:bg-opacity-90 px-8"
                      >
                        Submit Project
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default StartProject;
