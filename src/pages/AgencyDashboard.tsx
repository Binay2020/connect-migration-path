import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  FileText, 
  MessageCircle, 
  Search, 
  Filter,
  Clock, 
  CheckCircle, 
  AlertCircle,
  Building,
  Settings,
  LogOut,
  Globe,
  Bell,
  TrendingUp,
  Calendar
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const AgencyDashboard = () => {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const cases = [
    {
      id: 1,
      title: "Student Visa - University of Toronto",
      client: "Maria Santos",
      country: "Brazil",
      type: "Student Visa",
      status: "in-progress",
      priority: "high",
      lastUpdate: "2 hours ago",
      documents: 8,
      messages: 12,
      deadline: "2024-02-15"
    },
    {
      id: 2,
      title: "Work Permit - Tech Company",
      client: "Ahmed Hassan", 
      country: "Egypt",
      type: "Work Permit",
      status: "pending-review",
      priority: "medium",
      lastUpdate: "1 day ago",
      documents: 6,
      messages: 8,
      deadline: "2024-02-20"
    },
    {
      id: 3,
      title: "Family Reunification",
      client: "John Smith",
      country: "UK", 
      type: "Family Visa",
      status: "documentation",
      priority: "low",
      lastUpdate: "3 days ago",
      documents: 12,
      messages: 15,
      deadline: "2024-03-01"
    },
    {
      id: 4,
      title: "Permanent Residence Application",
      client: "Li Wei",
      country: "China",
      type: "PR Application",
      status: "approved",
      priority: "high",
      lastUpdate: "1 week ago",
      documents: 20,
      messages: 35,
      deadline: "2024-01-30"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-success text-success-foreground";
      case "in-progress": return "bg-primary text-primary-foreground";
      case "pending-review": return "bg-warning text-warning-foreground";
      case "documentation": return "bg-accent text-accent-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const filteredCases = cases.filter(case_ => {
    const matchesStatus = filterStatus === "all" || case_.status === filterStatus;
    const matchesSearch = case_.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         case_.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Globe className="h-5 w-5 text-primary-foreground" />
              </div>
              <Link to="/" className="text-xl font-bold text-foreground">VisaConnect</Link>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback>SW</AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="font-medium">Sarah Wilson</p>
                <p className="text-sm text-muted-foreground">Immigration Agent</p>
              </div>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5" />
                  Agency Portal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="default" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Client Cases
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  New Leads
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/messages">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Messages
                  </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/profile">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link to="/">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Welcome Section */}
            <div className="space-y-4">
              <h1 className="text-3xl font-bold text-foreground">Agency Dashboard</h1>
              <p className="text-muted-foreground">Manage your client cases and track progress across all immigration applications.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">12</p>
                      <p className="text-sm text-muted-foreground">Active Cases</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-success" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">8</p>
                      <p className="text-sm text-muted-foreground">Approved</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-warning" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">5</p>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card shadow-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Users className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">45</p>
                      <p className="text-sm text-muted-foreground">Total Clients</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filters and Search */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Client Cases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search cases or clients..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full sm:w-48">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cases</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="pending-review">Pending Review</SelectItem>
                      <SelectItem value="documentation">Documentation</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredCases.map((case_) => (
                    <Card key={case_.id} className="border border-border/50 hover:shadow-elevated transition-all cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg text-foreground">
                                <Link to={`/case/${case_.id}`} className="hover:text-primary transition-colors">
                                  {case_.title}
                                </Link>
                              </h3>
                              <Badge className={getStatusColor(case_.status)}>
                                {case_.status.replace("-", " ")}
                              </Badge>
                              <span className={`text-xs font-medium ${getPriorityColor(case_.priority)}`}>
                                {case_.priority} priority
                              </span>
                            </div>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                              <span className="font-medium">Client: {case_.client}</span>
                              <span>From: {case_.country}</span>
                              <span>Type: {case_.type}</span>
                              <span>Deadline: {case_.deadline}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-6">
                            <span className="flex items-center gap-1">
                              <FileText className="h-4 w-4" />
                              {case_.documents} documents
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="h-4 w-4" />
                              {case_.messages} messages
                            </span>
                          </div>
                          <div className="flex items-center gap-4">
                            <span>Updated {case_.lastUpdate}</span>
                            <Button variant="outline" size="sm" asChild>
                              <Link to={`/case/${case_.id}`}>
                                View Case
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyDashboard;