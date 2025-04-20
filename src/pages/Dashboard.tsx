
import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Bell, FileText, CreditCard, Calendar, Settings, User, SendIcon } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useNotifications } from "@/contexts/NotificationContext";
import ProjectDetails from "@/components/ProjectDetails";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  useEffect(() => {
    if (profile) {
      fetchProjects();
    }
  }, [profile]);
  
  const fetchProjects = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationClick = (notificationId: string) => {
    if (!user) return;
    markAsRead(notificationId);
  };
  
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground mt-1">In progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'pending').length}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Completed Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'completed').length}</div>
            <p className="text-xs text-muted-foreground mt-1">Overall project history</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Unread notifications</p>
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
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center ml-1">
                {unreadCount}
              </span>
            )}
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
                  {projects.map((project) => (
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
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedProjectId(project.id)}
                          >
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
                  <Button 
                    className="mt-6 bg-agency-blue"
                    onClick={() => navigate('/start-project')}
                  >
                    Start a Project
                  </Button>
                </div>
              )}

              <Dialog open={!!selectedProjectId} onOpenChange={() => setSelectedProjectId(null)}>
                <DialogContent className="max-w-md sm:max-w-lg md:max-w-xl">
                  {selectedProjectId && (
                    <ProjectDetails 
                      projectId={selectedProjectId}
                      onClose={() => setSelectedProjectId(null)}
                    />
                  )}
                </DialogContent>
              </Dialog>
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
              <PaymentHistory clientId={profile?.id || ''} />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Stay updated with project progress and messages</CardDescription>
              </div>
              {notifications.length > 0 && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => markAllAsRead()}
                >
                  Mark all as read
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {notifications.length > 0 ? (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`p-4 border rounded-lg ${!notification.is_read ? 'bg-blue-50 border-blue-100' : ''}`}
                      onClick={() => handleNotificationClick(notification.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className={`font-medium ${!notification.is_read ? 'text-blue-800' : ''}`}>
                            {notification.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-400 mt-2">
                            {new Date(notification.created_at).toLocaleString()}
                          </p>
                        </div>
                        {!notification.is_read && (
                          <span className="bg-blue-500 h-2 w-2 rounded-full"></span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border rounded-lg">
                  <Bell className="h-12 w-12 mx-auto text-gray-300" />
                  <h3 className="mt-4 text-xl font-medium">No notifications</h3>
                  <p className="text-gray-500 mt-2">You're all caught up!</p>
                </div>
              )}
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
  const [clients, setClients] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [notificationTitle, setNotificationTitle] = useState("");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  
  useEffect(() => {
    if (profile?.is_admin) {
      Promise.all([fetchClients(), fetchProjects(), fetchPayments()])
        .finally(() => setLoading(false));
    }
  }, [profile]);
  
  const fetchClients = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('is_admin', false);
        
      if (error) throw error;
      setClients(data || []);
      return data;
    } catch (error: any) {
      console.error('Error fetching clients:', error.message);
      return [];
    }
  };
  
  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setProjects(data || []);
      return data;
    } catch (error: any) {
      console.error('Error fetching projects:', error.message);
      return [];
    }
  };
  
  const fetchPayments = async () => {
    try {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setPayments(data || []);
      return data;
    } catch (error: any) {
      console.error('Error fetching payments:', error.message);
      return [];
    }
  };
  
  const sendNotification = async () => {
    if (!notificationTitle || !notificationMessage || !selectedClient) {
      toast({
        title: "Missing information",
        description: "Please fill all the fields",
        variant: "destructive"
      });
      return;
    }
    
    try {
      const { error } = await supabase
        .from('notifications')
        .insert({
          user_id: selectedClient,
          title: notificationTitle,
          message: notificationMessage,
          type: 'info',
          is_read: false
        });
        
      if (error) throw error;
      
      toast({
        title: "Notification sent",
        description: "The notification has been sent to the client",
        variant: "default"
      });
      
      setNotificationTitle("");
      setNotificationMessage("");
      setSelectedClient(null);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to send notification",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Clients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clients.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Registered clients</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Active Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently in progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${payments.reduce((sum, payment) => sum + (payment.amount || 0), 0).toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">All time earnings</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Pending Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${projects.filter(p => p.status === 'pending' && p.price).reduce((sum, p) => sum + (p.price || 0), 0).toFixed(2)}
            </div>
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
              {loading ? (
                <div className="text-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
                  <p className="mt-4">Loading clients...</p>
                </div>
              ) : clients.length > 0 ? (
                <div className="space-y-4">
                  {clients.map((client) => (
                    <div key={client.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">
                            {client.first_name} {client.last_name}
                          </h3>
                          {client.company_name && (
                            <p className="text-sm text-gray-500">{client.company_name}</p>
                          )}
                          <p className="text-sm mt-1">{client.email}</p>
                          {client.phone && (
                            <p className="text-sm text-gray-500">{client.phone}</p>
                          )}
                        </div>
                        <div>
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border rounded-lg">
                  <User className="h-12 w-12 mx-auto text-gray-300" />
                  <h3 className="mt-4 text-xl font-medium">No clients yet</h3>
                  <p className="text-gray-500 mt-2">Client information will appear here</p>
                </div>
              )}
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
              {loading ? (
                <div className="text-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
                  <p className="mt-4">Loading projects...</p>
                </div>
              ) : projects.length > 0 ? (
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{project.title}</h3>
                          <p className="text-sm text-gray-500">{project.description?.substring(0, 100)}{project.description?.length > 100 ? '...' : ''}</p>
                          <div className="flex items-center mt-2">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              project.status === 'active' ? 'bg-green-100 text-green-800' :
                              project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {project.status?.charAt(0).toUpperCase() + project.status?.slice(1)}
                            </span>
                            {project.price && (
                              <span className="ml-2 text-sm">
                                ${project.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {project.status === 'pending' && (
                            <Button size="sm" className="bg-green-600">
                              Approve
                            </Button>
                          )}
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
                  <p className="text-gray-500 mt-2">Projects will appear here</p>
                </div>
              )}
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
              {loading ? (
                <div className="text-center py-10">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
                  <p className="mt-4">Loading payments...</p>
                </div>
              ) : payments.length > 0 ? (
                <div className="space-y-4">
                  {payments.map((payment) => (
                    <div key={payment.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold">Payment #{payment.id.substring(0, 8)}</h3>
                          <p className="text-sm text-gray-500">
                            Project: {payment.project_id}
                          </p>
                          <p className="text-sm text-gray-500">
                            Date: {new Date(payment.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${payment.amount.toFixed(2)}</p>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {payment.status?.charAt(0).toUpperCase() + payment.status?.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border rounded-lg">
                  <CreditCard className="h-12 w-12 mx-auto text-gray-300" />
                  <h3 className="mt-4 text-xl font-medium">No payments yet</h3>
                  <p className="text-gray-500 mt-2">Payment records will appear here</p>
                </div>
              )}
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
              <div className="space-y-4">
                <div>
                  <Label htmlFor="client">Select Client</Label>
                  <select
                    id="client"
                    className="w-full mt-1 px-3 py-2 border rounded-md"
                    value={selectedClient || ""}
                    onChange={(e) => setSelectedClient(e.target.value)}
                  >
                    <option value="">Select a client</option>
                    {clients.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.first_name} {client.last_name} {client.company_name ? `(${client.company_name})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="title">Notification Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter notification title"
                    value={notificationTitle}
                    onChange={(e) => setNotificationTitle(e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Enter your message"
                    className="min-h-[100px]"
                    value={notificationMessage}
                    onChange={(e) => setNotificationMessage(e.target.value)}
                  />
                </div>
                
                <Button className="w-full" onClick={sendNotification}>
                  <SendIcon className="mr-2 h-4 w-4" />
                  Send Notification
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface PaymentHistoryProps {
  clientId: string;
}

const PaymentHistory = ({ clientId }: PaymentHistoryProps) => {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchPayments();
  }, [clientId]);
  
  const fetchPayments = async () => {
    if (!clientId) {
      setLoading(false);
      return;
    }
    
    try {
      // Get all projects for this client
      const { data: projects, error: projectError } = await supabase
        .from('projects')
        .select('id')
        .eq('client_id', clientId);
        
      if (projectError) throw projectError;
      
      if (!projects || projects.length === 0) {
        setPayments([]);
        setLoading(false);
        return;
      }
      
      // Get payments for these projects
      const projectIds = projects.map(p => p.id);
      const { data, error } = await supabase
        .from('payments')
        .select('*, projects(*)')
        .in('project_id', projectIds)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setPayments(data || []);
    } catch (error) {
      console.error('Error fetching payment history:', error);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <div className="text-center py-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800 mx-auto"></div>
        <p className="mt-4">Loading payment history...</p>
      </div>
    );
  }
  
  if (payments.length === 0) {
    return (
      <div className="text-center py-12 border rounded-lg">
        <CreditCard className="h-12 w-12 mx-auto text-gray-300" />
        <h3 className="mt-4 text-xl font-medium">No payments yet</h3>
        <p className="text-gray-500 mt-2">Your payment history will appear here</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {payments.map((payment) => (
        <div key={payment.id} className="border rounded-lg p-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold">
                {payment.projects?.title || `Project: ${payment.project_id.substring(0, 8)}...`}
              </h3>
              <p className="text-sm text-gray-500">
                Date: {new Date(payment.created_at).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500">
                Payment method: {payment.payment_method || 'Card'}
              </p>
            </div>
            <div className="text-right">
              <p className="font-semibold">${payment.amount.toFixed(2)}</p>
              <span className={`inline-block px-2 py-1 text-xs rounded-full mt-1 ${
                payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {payment.status?.charAt(0).toUpperCase() + payment.status?.slice(1)}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;
