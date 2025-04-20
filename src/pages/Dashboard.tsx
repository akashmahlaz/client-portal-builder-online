import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Bell, FileText, CreditCard, Calendar, Settings, User } from "lucide-react";

// Define the profile type based on our Supabase structure
type Profile = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  company_name: string | null;
  is_admin: boolean | null;
  phone: string | null;
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      fetchUserProfile();
    }
  }, [user, loading]);

  const fetchUserProfile = async () => {
    if (!user) return;
    
    setProfileLoading(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
        
      if (error) {
        throw error;
      }
      
      setProfile(data);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading profile",
        description: error.message,
      });
    } finally {
      setProfileLoading(false);
    }
  };

  if (loading || profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-center">
          <h2 className="text-2xl font-semibold">Loading Dashboard...</h2>
          <p className="text-gray-500">Please wait</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }
  
  const isAdmin = profile?.is_admin === true;
  const userFullName = profile ? `${profile.first_name || ''} ${profile.last_name || ''}`.trim() : 'User';

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-2">Welcome, {userFullName}</h1>
      <p className="text-gray-500 mb-8">{isAdmin ? 'Admin Dashboard' : 'Client Dashboard'}</p>

      {isAdmin ? (
        <AdminDashboard profile={profile} />
      ) : (
        <ClientDashboard profile={profile} />
      )}
    </div>
  );
};

const ClientDashboard = ({ profile }: { profile: Profile | null }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  
  useEffect(() => {
    if (profile) {
      fetchProjects();
    }
  }, [profile]);
  
  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('client_id', profile?.id)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter((p: any) => p.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground mt-1">+2 since last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter((p: any) => p.status === 'pending').length}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Completed Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter((p: any) => p.status === 'completed').length}</div>
            <p className="text-xs text-muted-foreground mt-1">Overall project history</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹0.00</div>
            <p className="text-xs text-muted-foreground mt-1">Total pending payments</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="projects">
        <TabsList className="mb-6">
          <TabsTrigger value="projects" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>Projects</span>
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span>Payments</span>
          </TabsTrigger>
          <TabsTrigger value="schedule" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Schedule</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="projects">
          <Card>
            <CardHeader>
              <CardTitle>Your Projects</CardTitle>
              <CardDescription>
                View and manage all your current and past projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
                  <p className="mt-4">Loading projects...</p>
                </div>
              ) : projects.length > 0 ? (
                <div className="space-y-4">
                  {projects.map((project: any) => (
                    <div key={project.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-sm text-gray-500">{project.description?.substring(0, 100)}{project.description?.length > 100 ? '...' : ''}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            project.status === 'active' ? 'bg-green-100 text-green-800' :
                            project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {project.status?.charAt(0).toUpperCase() + project.status?.slice(1)}
                          </span>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border rounded-lg">
                  <FileText className="h-12 w-12 mx-auto text-gray-300" />
                  <h3 className="mt-4 text-xl font-medium">No projects yet</h3>
                  <p className="text-gray-500 mt-2">Start a new project to see it here</p>
                  <Button className="mt-6 bg-agency-blue">Start a Project</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
              <CardDescription>View all your payments and invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <CreditCard className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No payments yet</h3>
                <p className="text-gray-500 mt-2">Your payment history will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Stay updated with project progress and messages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <Bell className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No notifications</h3>
                <p className="text-gray-500 mt-2">You're all caught up!</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="schedule">
          <Card>
            <CardHeader>
              <CardTitle>Project Schedule</CardTitle>
              <CardDescription>View upcoming milestones and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <Calendar className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No scheduled events</h3>
                <p className="text-gray-500 mt-2">Your project timeline will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your profile and preferences</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-2">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Name</p>
                      <p>{profile?.first_name} {profile?.last_name}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Company</p>
                      <p>{profile?.company_name || 'Not specified'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Email</p>
                      <p>{user?.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-500">Phone</p>
                      <p>{profile?.phone || 'Not specified'}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-4">
                    <User className="mr-2 h-4 w-4" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const AdminDashboard = ({ profile }: { profile: Profile | null }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground mt-1">+0 since last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground mt-1">Currently in progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹0.00</div>
            <p className="text-xs text-muted-foreground mt-1">All time earnings</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹0.00</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting payment</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="clients">
        <TabsList className="mb-6">
          <TabsTrigger value="clients" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Clients</span>
          </TabsTrigger>
          <TabsTrigger value="projects" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span>Projects</span>
          </TabsTrigger>
          <TabsTrigger value="payments" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span>Payments</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="clients">
          <Card>
            <CardHeader>
              <CardTitle>Client Management</CardTitle>
              <CardDescription>Manage all your clients</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <User className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No clients yet</h3>
                <p className="text-gray-500 mt-2">Client information will appear here</p>
                <Button className="mt-6 bg-agency-blue">Add New Client</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projects">
          <Card>
            <CardHeader>
              <CardTitle>Project Management</CardTitle>
              <CardDescription>Oversee all projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <FileText className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No projects yet</h3>
                <p className="text-gray-500 mt-2">Projects will appear here</p>
                <Button className="mt-6 bg-agency-blue">Create New Project</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle>Payment Management</CardTitle>
              <CardDescription>Track all payments and invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <CreditCard className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No payments yet</h3>
                <p className="text-gray-500 mt-2">Payment records will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Send Notifications</CardTitle>
              <CardDescription>Send messages and updates to clients</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 border rounded-lg">
                <Bell className="h-12 w-12 mx-auto text-gray-300" />
                <h3 className="mt-4 text-xl font-medium">No notifications sent</h3>
                <p className="text-gray-500 mt-2">Start sending notifications to clients</p>
                <Button className="mt-6 bg-agency-blue">Create Notification</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Dashboard;
