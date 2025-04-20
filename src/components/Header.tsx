
import React from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Signed out successfully",
        description: "You have been logged out of your account.",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error signing out",
        description: error.message || "An error occurred while signing out",
      });
    }
  };

  return (
    <header className="w-full py-4 bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="text-2xl font-bold gradient-text">DevStudio</Link>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-agency-blue font-medium">Home</Link>
          <Link to="/services" className="text-gray-700 hover:text-agency-blue font-medium">Services</Link>
          <Link to="/projects" className="text-gray-700 hover:text-agency-blue font-medium">Projects</Link>
          <Link to="/contact" className="text-gray-700 hover:text-agency-blue font-medium">Contact</Link>
        </nav>
        
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="outline" className="border-agency-blue text-agency-blue hover:text-white hover:bg-agency-blue">
                  Dashboard
                </Button>
              </Link>
              <Button 
                variant="outline" 
                className="border-agency-blue text-agency-blue hover:text-white hover:bg-agency-blue"
                onClick={handleSignOut}
              >
                Log Out
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button variant="outline" className="border-agency-blue text-agency-blue hover:text-white hover:bg-agency-blue">
                Log In
              </Button>
            </Link>
          )}
          <Link to="/start-project">
            <Button className="bg-agency-orange text-white hover:opacity-90">
              Start a Project
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
