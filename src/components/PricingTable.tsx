
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CheckIcon, XIcon } from "lucide-react";

interface PackageFeature {
  title: string;
  basic: boolean;
  pro: boolean;
  premium: boolean;
}

interface PricingPackage {
  title: string;
  monthlyPrice: number;
  oneTimePrice: number;
  description: string;
  primaryFeatures: string[];
  isPopular?: boolean;
}

const PricingTable = () => {
  const [isMonthly, setIsMonthly] = useState(false);
  const [selectedTech, setSelectedTech] = useState<"wix" | "wordpress" | "react">("wordpress");

  const pricingPackages: Record<string, PricingPackage[]> = {
    wix: [
      {
        title: "Basic",
        monthlyPrice: 50,
        oneTimePrice: 500,
        description: "Perfect for small businesses needing a simple website.",
        primaryFeatures: ["Up to 5 pages", "Mobile responsive", "SEO basics", "Contact form"],
      },
      {
        title: "Pro",
        monthlyPrice: 100,
        oneTimePrice: 1000,
        description: "Great for growing businesses with more complex needs.",
        primaryFeatures: ["Up to 10 pages", "Blog integration", "Advanced SEO", "Newsletter signup"],
        isPopular: true,
      },
      {
        title: "Premium",
        monthlyPrice: 200,
        oneTimePrice: 2000,
        description: "For businesses needing comprehensive online presence.",
        primaryFeatures: ["Unlimited pages", "E-commerce integration", "Custom animations", "Advanced analytics"],
      },
    ],
    wordpress: [
      {
        title: "Basic",
        monthlyPrice: 150,
        oneTimePrice: 2000,
        description: "Custom WordPress site with essential features.",
        primaryFeatures: ["Custom theme", "Mobile responsive", "SEO optimization", "Performance tuning"],
      },
      {
        title: "Pro",
        monthlyPrice: 300,
        oneTimePrice: 5000,
        description: "Advanced WordPress site with custom functionality.",
        primaryFeatures: ["Custom plugins", "E-commerce ready", "Membership features", "Advanced security"],
        isPopular: true,
      },
      {
        title: "Premium",
        monthlyPrice: 600,
        oneTimePrice: 10000,
        description: "Enterprise-level WordPress solution.",
        primaryFeatures: ["Custom API integrations", "Advanced e-commerce", "Multilingual support", "Custom post types"],
      },
    ],
    react: [
      {
        title: "Basic",
        monthlyPrice: 500,
        oneTimePrice: 8000,
        description: "Modern React application with core functionality.",
        primaryFeatures: ["SPA architecture", "REST API integration", "User authentication", "Mobile responsive"],
      },
      {
        title: "Pro",
        monthlyPrice: 1000,
        oneTimePrice: 20000,
        description: "Advanced React application with custom features.",
        primaryFeatures: ["Complex state management", "Third-party API integration", "Unit testing", "CI/CD pipeline"],
        isPopular: true,
      },
      {
        title: "Premium",
        monthlyPrice: 2500,
        oneTimePrice: 50000,
        description: "Enterprise-grade React application with all features.",
        primaryFeatures: ["Full-stack solution", "Microservices architecture", "Real-time features", "Advanced analytics"],
      },
    ],
  };

  const packageFeatures: PackageFeature[] = [
    { title: "Custom Design", basic: true, pro: true, premium: true },
    { title: "Mobile Responsive", basic: true, pro: true, premium: true },
    { title: "SEO Optimization", basic: true, pro: true, premium: true },
    { title: "Content Management", basic: true, pro: true, premium: true },
    { title: "Performance Optimization", basic: false, pro: true, premium: true },
    { title: "Advanced Analytics", basic: false, pro: true, premium: true },
    { title: "E-commerce Functionality", basic: false, pro: selectedTech !== "wix", premium: true },
    { title: "User Authentication", basic: false, pro: selectedTech === "react", premium: true },
    { title: "Custom API Integration", basic: false, pro: false, premium: true },
    { title: "Multi-language Support", basic: false, pro: false, premium: true },
    { title: "Third-party Service Integration", basic: false, pro: false, premium: true },
  ];

  const renderPackages = () => {
    return pricingPackages[selectedTech].map((pkg, index) => (
      <div 
        key={index} 
        className={`border rounded-xl p-6 flex flex-col hover-scale transition-all ${pkg.isPopular ? 'border-agency-blue shadow-lg relative' : 'border-gray-200'}`}
      >
        {pkg.isPopular && (
          <Badge className="absolute top-0 right-0 transform translate-x-1/4 -translate-y-1/2 bg-agency-blue">
            Most Popular
          </Badge>
        )}
        
        <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
        
        <div className="mb-4">
          <span className="text-3xl font-bold">${isMonthly ? pkg.monthlyPrice : pkg.oneTimePrice}</span>
          <span className="text-gray-600">{isMonthly ? "/month" : " one-time"}</span>
        </div>
        
        <p className="text-gray-600 mb-6">{pkg.description}</p>
        
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Includes:</h4>
          <ul className="space-y-2">
            {pkg.primaryFeatures.map((feature, i) => (
              <li key={i} className="flex items-center">
                <CheckIcon className="h-5 w-5 text-agency-green mr-2" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mt-auto pt-4">
          <Button className="w-full bg-agency-blue hover:bg-opacity-90">
            Choose {pkg.title}
          </Button>
        </div>
      </div>
    ));
  };

  return (
    <section className="py-16 bg-white" id="pricing">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No hidden fees or surprises. Choose the package that's right for your business.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center items-center mb-12 space-y-6 md:space-y-0 md:space-x-6">
          <div className="flex justify-center">
            <div className="bg-gray-100 p-1 rounded-lg inline-flex">
              <button
                onClick={() => setIsMonthly(false)}
                className={`px-4 py-2 rounded-md text-sm font-medium ${!isMonthly ? 'bg-white shadow-sm text-agency-blue' : 'text-gray-700'}`}
              >
                One-Time Payment
              </button>
              <button
                onClick={() => setIsMonthly(true)}
                className={`px-4 py-2 rounded-md text-sm font-medium ${isMonthly ? 'bg-white shadow-sm text-agency-blue' : 'text-gray-700'}`}
              >
                Monthly Retainer
              </button>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="bg-gray-100 p-1 rounded-lg inline-flex">
              <button
                onClick={() => setSelectedTech("wix")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${selectedTech === "wix" ? 'bg-white shadow-sm text-agency-blue' : 'text-gray-700'}`}
              >
                Wix/Shopify
              </button>
              <button
                onClick={() => setSelectedTech("wordpress")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${selectedTech === "wordpress" ? 'bg-white shadow-sm text-agency-blue' : 'text-gray-700'}`}
              >
                WordPress
              </button>
              <button
                onClick={() => setSelectedTech("react")}
                className={`px-4 py-2 rounded-md text-sm font-medium ${selectedTech === "react" ? 'bg-white shadow-sm text-agency-blue' : 'text-gray-700'}`}
              >
                React/Next.js
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {renderPackages()}
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 animate-scale-in">
          <h3 className="text-2xl font-bold mb-6">What's included in each plan</h3>
          
          <div className="grid grid-cols-4 gap-4">
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4">Feature</h4>
              {packageFeatures.map((feature, index) => (
                <div key={index} className="py-3 border-t border-gray-200">
                  <span className="font-medium">{feature.title}</span>
                </div>
              ))}
            </div>
            
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4 text-center">Basic</h4>
              {packageFeatures.map((feature, index) => (
                <div key={index} className="py-3 border-t border-gray-200 flex justify-center">
                  {feature.basic ? 
                    <CheckIcon className="h-5 w-5 text-agency-green" /> : 
                    <XIcon className="h-5 w-5 text-gray-300" />
                  }
                </div>
              ))}
            </div>
            
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4 text-center">Pro</h4>
              {packageFeatures.map((feature, index) => (
                <div key={index} className="py-3 border-t border-gray-200 flex justify-center">
                  {feature.pro ? 
                    <CheckIcon className="h-5 w-5 text-agency-green" /> : 
                    <XIcon className="h-5 w-5 text-gray-300" />
                  }
                </div>
              ))}
            </div>
            
            <div className="col-span-1">
              <h4 className="text-lg font-semibold mb-4 text-center">Premium</h4>
              {packageFeatures.map((feature, index) => (
                <div key={index} className="py-3 border-t border-gray-200 flex justify-center">
                  {feature.premium ? 
                    <CheckIcon className="h-5 w-5 text-agency-green" /> : 
                    <XIcon className="h-5 w-5 text-gray-300" />
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Need something custom? We offer tailored solutions to meet your specific requirements.
          </p>
          <Button size="lg" className="bg-agency-blue hover:bg-opacity-90">
            Get a Custom Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingTable;
