
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import PaymentForm from "./PaymentForm";

interface ProjectDetailsProps {
  projectId: string;
  onClose?: () => void;
}

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  price: number | null;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  client_id: string;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ projectId, onClose }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchProjectDetails();
  }, [projectId]);

  const fetchProjectDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', projectId)
        .single();
        
      if (error) throw error;
      setProject(data);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Could not load project details",
        variant: "destructive"
      });
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPayment(false);
    fetchProjectDetails();
  };

  if (loading) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!project) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="text-center py-6">
            <p>Project not found</p>
            <Button className="mt-4" onClick={onClose}>Close</Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      {!showPayment ? (
        <>
          <CardHeader>
            <CardTitle>{project.title}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-1">Status</p>
              <span className={`px-2 py-1 text-xs rounded-full ${
                project.status === 'active' ? 'bg-green-100 text-green-800' :
                project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
              </span>
            </div>
            
            {project.description && (
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Description</p>
                <p className="text-gray-800">{project.description}</p>
              </div>
            )}
            
            {project.price !== null && (
              <div className="mb-6">
                <p className="text-sm text-gray-500 mb-1">Price</p>
                <p className="text-gray-800 font-semibold">${project.price.toFixed(2)}</p>
              </div>
            )}
            
            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-1">Created</p>
              <p className="text-gray-800">{new Date(project.created_at).toLocaleDateString()}</p>
            </div>
            
            {project.status === 'pending' && project.price !== null && (
              <Button 
                className="bg-agency-blue w-full" 
                onClick={() => setShowPayment(true)}
              >
                Proceed to Payment
              </Button>
            )}
            
            {project.status === 'active' && (
              <div className="p-4 bg-green-50 border border-green-100 rounded-md">
                <p className="text-green-800">
                  Your project is active! Our team is working on it and will update you on the progress.
                </p>
              </div>
            )}
            
            {project.status === 'completed' && (
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-md">
                <p className="text-blue-800">
                  This project has been completed. Thank you for working with us!
                </p>
              </div>
            )}
            
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={onClose}
            >
              Close
            </Button>
          </CardContent>
        </>
      ) : (
        <CardContent className="p-0">
          <PaymentForm
            projectId={project.id}
            amount={project.price || 0}
            onSuccess={handlePaymentSuccess}
            onCancel={() => setShowPayment(false)}
          />
        </CardContent>
      )}
    </Card>
  );
};

export default ProjectDetails;
