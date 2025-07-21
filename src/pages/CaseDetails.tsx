import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { 
  ArrowLeft, 
  FileText, 
  MessageCircle, 
  Clock, 
  CheckCircle, 
  Download,
  Send,
  User,
  Building,
  Globe,
  Calendar,
  AlertCircle,
  Plus,
  Edit
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const CaseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [newMessage, setNewMessage] = useState("");
  const [caseData, setCaseData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    case_type: "",
    urgency: "",
    current_country: "",
    destination_country: ""
  });

  useEffect(() => {
    if (id && user) {
      fetchCaseData();
    }
  }, [id, user]);

  const fetchCaseData = async () => {
    try {
      const { data, error } = await supabase
        .from('cases')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      
      setCaseData(data);
      setEditData({
        title: data.title || "",
        description: data.description || "",
        case_type: data.case_type || "",
        urgency: data.urgency || "",
        current_country: data.current_country || "",
        destination_country: data.destination_country || ""
      });
    } catch (error) {
      console.error('Error fetching case:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = async () => {
    try {
      const { error } = await supabase
        .from('cases')
        .update(editData)
        .eq('id', id);

      if (error) throw error;
      
      setIsEditing(false);
      fetchCaseData(); // Refresh data
    } catch (error) {
      console.error('Error updating case:', error);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData({
      title: caseData?.title || "",
      description: caseData?.description || "",
      case_type: caseData?.case_type || "",
      urgency: caseData?.urgency || "",
      current_country: caseData?.current_country || "",
      destination_country: caseData?.destination_country || ""
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading case details...</p>
        </div>
      </div>
    );
  }

  if (!caseData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Case Not Found</h2>
          <p className="text-muted-foreground mb-4">The case you're looking for doesn't exist or you don't have access to it.</p>
          <Button asChild>
            <Link to="/immigrant-dashboard">Return to Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "in-progress": return "bg-primary text-primary-foreground";
      case "pending": return "bg-warning text-warning-foreground";
      case "upcoming": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In real app, this would send the message
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link to="/immigrant-dashboard">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="h-5 w-5 text-primary-foreground" />
              </div>
              <Link to="/" className="text-xl font-bold text-foreground">VisaConnect</Link>
            </div>
            <div className="ml-auto">
              <Badge className={getStatusColor(caseData.status)}>
                {caseData.status.replace("-", " ")}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Case Overview */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl mb-2">{caseData.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Case #{caseData.id.slice(0, 8)}</span>
                      <span>Created {new Date(caseData.created_at).toLocaleDateString()}</span>
                      <span>Updated {new Date(caseData.updated_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className={`${caseData.urgency === 'high' ? 'text-destructive border-destructive' : ''}`}>
                      {caseData.urgency} urgency
                    </Badge>
                    <Button variant="outline" size="sm" onClick={handleEdit}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="font-semibold mb-2 block">Case Title</label>
                      <input
                        value={editData.title}
                        onChange={(e) => setEditData({...editData, title: e.target.value})}
                        className="w-full p-2 border rounded"
                      />
                    </div>
                    <div>
                      <label className="font-semibold mb-2 block">Case Description</label>
                      <textarea
                        value={editData.description}
                        onChange={(e) => setEditData({...editData, description: e.target.value})}
                        className="w-full p-2 border rounded h-24"
                      />
                    </div>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="font-semibold mb-1 block">Case Type</label>
                        <input
                          value={editData.case_type}
                          onChange={(e) => setEditData({...editData, case_type: e.target.value})}
                          className="w-full p-2 border rounded"
                        />
                      </div>
                      <div>
                        <label className="font-semibold mb-1 block">From</label>
                        <input
                          value={editData.current_country}
                          onChange={(e) => setEditData({...editData, current_country: e.target.value})}
                          className="w-full p-2 border rounded"
                        />
                      </div>
                      <div>
                        <label className="font-semibold mb-1 block">To</label>
                        <input
                          value={editData.destination_country}
                          onChange={(e) => setEditData({...editData, destination_country: e.target.value})}
                          className="w-full p-2 border rounded"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSaveEdit} variant="default">Save</Button>
                      <Button onClick={handleCancelEdit} variant="outline">Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <h4 className="font-semibold mb-2">Case Description</h4>
                      <p className="text-muted-foreground">{caseData.description || "No description provided"}</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <h4 className="font-semibold mb-1">Case Type</h4>
                        <p className="text-muted-foreground">{caseData.case_type}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">From</h4>
                        <p className="text-muted-foreground">{caseData.current_country || "Not specified"}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">To</h4>
                        <p className="text-muted-foreground">{caseData.destination_country || "Not specified"}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-semibold">Case Progress</h4>
                        <span className="text-sm text-muted-foreground">{caseData.progress}%</span>
                      </div>
                      <Progress value={caseData.progress} className="h-3" />
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Case Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-success"></div>
                    <div className="flex-1">
                      <p className="font-medium">Case submitted</p>
                      <p className="text-sm text-muted-foreground">{new Date(caseData.created_at).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="default">completed</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-warning"></div>
                    <div className="flex-1">
                      <p className="font-medium">Awaiting agency review</p>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                    <Badge variant="secondary">pending</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Documents (0)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No documents uploaded yet</p>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Documents
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Agent Info */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Available for Agencies
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <p className="text-muted-foreground mb-4">
                    {caseData.is_public ? "This case is visible to agencies" : "This case is private"}
                  </p>
                  <Badge variant={caseData.is_public ? "default" : "secondary"}>
                    {caseData.is_public ? "Public" : "Private"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Case Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>Documents</span>
                  </div>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <span>Messages</span>
                  </div>
                  <span className="font-semibold">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Last Update</span>
                  </div>
                  <span className="font-semibold">{new Date(caseData.updated_at).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>

            {/* Messages */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Messages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-8">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">No messages yet</p>
                  <p className="text-sm text-muted-foreground">Messages will appear here when agencies respond to your case</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetails;