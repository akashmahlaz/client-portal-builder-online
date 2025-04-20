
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
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const StartProject = () => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const nextStep = () => {
    setStep(step + 1);
    window.scrollTo(0, 0);
  };
  
  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  // Populate form with user data if available
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
          
        if (error) throw error;
        
        if (data) {
          setFirstName(data.first_name || '');
          setLastName(data.last_name || '');
          setCompany(data.company_name || '');
          setPhone(data.phone || '');
        }
        
        if (user.email) {
          setEmail(user.email);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
      }
    };
    
    fetchUserProfile();
  }, [user]);

  const handleSubmitProject = async () => {
    if (!termsAccepted) {
      toast({
        title: "Terms not accepted",
        description: "Please accept the terms and conditions to continue.",
        variant: "destructive"
      });
      return;
    }
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to submit a project.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Create the project in Supabase
      const { data, error } = await supabase
        .from('projects')
        .insert({
          client_id: user.id,
          title: `${projectType || 'New Project'} - ${company || firstName}`,
          description: description,
          status: 'pending',
          price: budget ? parseFloat(budget.replace(/[^0-9.]/g, '')) : null
        })
        .select()
        .single();
        
      if (error) throw error;
      
      // Update user profile if needed
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          first_name: firstName,
          last_name: lastName,
          company_name: company,
          phone: phone,
          updated_at: new Date().toISOString()
        });
        
      if (profileError) throw profileError;
      
      // Create a notification for admins
      const { error: notifError } = await supabase
        .from('notifications')
        .insert({
          title: "New Project Request",
          message: `New ${projectType} project request from ${firstName} ${lastName}`,
          type: "info",
          user_id: user.id
        });
        
      if (notifError) console.error("Error creating notification:", notifError);
      
      toast({
        title: "Project submitted successfully!",
        description: "We'll review your request and contact you shortly.",
        variant: "default"
      });
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error submitting project",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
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
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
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
                        <Input 
                          id="firstName" 
                          placeholder="John" 
                          value={firstName} 
                          onChange={(e) => setFirstName(e.target.value)} 
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name
                        </label>
                        <Input 
                          id="lastName" 
                          placeholder="Doe" 
                          value={lastName} 
                          onChange={(e) => setLastName(e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="john@example.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          disabled={!!user?.email}
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <Input 
                          id="phone" 
                          placeholder="(555) 123-4567" 
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company Name (optional)
                      </label>
                      <Input 
                        id="company" 
                        placeholder="Your Company LLC" 
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>
                    
                    <div className="mb-8">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="newsletter" 
                          checked={newsletter}
                          onCheckedChange={(checked) => setNewsletter(checked as boolean)}
                        />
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
                        
                        <div className="flex justify-between">
                          <span className="text-gray-600">Contact:</span>
                          <span className="font-medium">{firstName} {lastName}</span>
                        </div>
                        
                        {company && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Company:</span>
                            <span className="font-medium">{company}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="mb-8">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="terms" 
                          checked={termsAccepted}
                          onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                        />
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
                        onClick={handleSubmitProject}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Submitting..." : "Submit Project"}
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
