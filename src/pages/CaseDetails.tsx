import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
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
  Plus
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

const CaseDetails = () => {
  const { id } = useParams();
  const [newMessage, setNewMessage] = useState("");

  // Mock data - in real app, this would be fetched based on the ID
  const caseData = {
    id: 1,
    title: "Student Visa Application - University of Toronto",
    client: "Maria Santos",
    agent: "Sarah Wilson",
    agencyName: "Global Immigration Services",
    status: "in-progress",
    priority: "high",
    progress: 65,
    createdDate: "2024-01-15",
    deadline: "2024-02-15",
    lastUpdate: "2 hours ago",
    description: "Applying for a student visa to pursue Master's in Computer Science at University of Toronto. Need assistance with document preparation and application process.",
    caseType: "Student Visa",
    currentCountry: "Brazil",
    destinationCountry: "Canada",
    documents: [
      { name: "Passport.pdf", size: "2.4 MB", uploaded: "2024-01-15" },
      { name: "University_Acceptance.pdf", size: "1.2 MB", uploaded: "2024-01-16" },
      { name: "Financial_Statement.pdf", size: "3.1 MB", uploaded: "2024-01-17" },
      { name: "IELTS_Certificate.pdf", size: "1.8 MB", uploaded: "2024-01-18" }
    ],
    messages: [
      {
        id: 1,
        sender: "agent",
        name: "Sarah Wilson",
        message: "Thank you for submitting your case. I've reviewed your initial documents and they look good. We'll need a few additional documents to complete your application.",
        timestamp: "2024-01-20 10:30",
        avatar: "SW"
      },
      {
        id: 2,
        sender: "client",
        name: "Maria Santos", 
        message: "Hi Sarah, thank you for the quick response. What additional documents do you need from me?",
        timestamp: "2024-01-20 14:15",
        avatar: "MS"
      },
      {
        id: 3,
        sender: "agent",
        name: "Sarah Wilson",
        message: "We need your birth certificate, police clearance certificate, and medical exam results. I'll send you the specific requirements for each.",
        timestamp: "2024-01-20 15:45",
        avatar: "SW"
      }
    ],
    timeline: [
      { event: "Case submitted", date: "2024-01-15", status: "completed" },
      { event: "Initial review completed", date: "2024-01-16", status: "completed" },
      { event: "Additional documents requested", date: "2024-01-20", status: "completed" },
      { event: "Document verification", date: "2024-01-25", status: "pending" },
      { event: "Application submission", date: "2024-02-01", status: "upcoming" },
      { event: "Interview scheduling", date: "2024-02-10", status: "upcoming" }
    ]
  };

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
                      <span>Case #{caseData.id}</span>
                      <span>Created {caseData.createdDate}</span>
                      <span>Deadline {caseData.deadline}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className={`${caseData.priority === 'high' ? 'text-destructive border-destructive' : ''}`}>
                    {caseData.priority} priority
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Case Description</h4>
                  <p className="text-muted-foreground">{caseData.description}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold mb-1">Case Type</h4>
                    <p className="text-muted-foreground">{caseData.caseType}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">From</h4>
                    <p className="text-muted-foreground">{caseData.currentCountry}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">To</h4>
                    <p className="text-muted-foreground">{caseData.destinationCountry}</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold">Case Progress</h4>
                    <span className="text-sm text-muted-foreground">{caseData.progress}%</span>
                  </div>
                  <Progress value={caseData.progress} className="h-3" />
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Case Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {caseData.timeline.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${
                        item.status === 'completed' ? 'bg-success' :
                        item.status === 'pending' ? 'bg-warning' : 'bg-muted'
                      }`}></div>
                      <div className="flex-1">
                        <p className="font-medium">{item.event}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <Badge variant={item.status === 'completed' ? 'default' : 'secondary'}>
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Documents ({caseData.documents.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {caseData.documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {doc.size} • Uploaded {doc.uploaded}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Additional Documents
                </Button>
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
                  Your Agent
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback>SW</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{caseData.agent}</p>
                    <p className="text-sm text-muted-foreground">{caseData.agencyName}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>License:</span>
                    <span className="font-medium">#IA-12345</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Experience:</span>
                    <span className="font-medium">8 years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Success Rate:</span>
                    <span className="font-medium text-success">95%</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message Agent
                </Button>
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
                  <span className="font-semibold">{caseData.documents.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <span>Messages</span>
                  </div>
                  <span className="font-semibold">{caseData.messages.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>Last Update</span>
                  </div>
                  <span className="font-semibold">{caseData.lastUpdate}</span>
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
                <div className="space-y-4 max-h-64 overflow-y-auto">
                  {caseData.messages.map((message) => (
                    <div key={message.id} className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback className="text-xs">{message.avatar}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{message.name}</span>
                        <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8">{message.message}</p>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-2">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="min-h-20"
                  />
                  <Button onClick={handleSendMessage} className="w-full" variant="hero">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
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