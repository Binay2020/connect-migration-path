import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Building, 
  ArrowRight, 
  Globe, 
  FileText, 
  MessageCircle,
  Users,
  Shield,
  Clock
} from "lucide-react";

const UserTypeSelector = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">Get Started</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Path
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Whether you're seeking immigration help or providing professional services, 
            we have the right solution for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* For Immigrants/Students */}
          <Card className="bg-gradient-card border-border/50 hover:shadow-elevated transition-all duration-300 hover:scale-105 animate-slide-up group">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-card-foreground">
                I Need Immigration Help
              </CardTitle>
              <p className="text-muted-foreground">
                Get expert guidance for your visa, immigration, or study abroad journey
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Submit Your Case</h4>
                    <p className="text-sm text-muted-foreground">Upload documents and describe your immigration needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Get Expert Advice</h4>
                    <p className="text-sm text-muted-foreground">Connect with qualified immigration professionals</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Track Progress</h4>
                    <p className="text-sm text-muted-foreground">Monitor your case status and receive updates</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="text-center">
                  <FileText className="h-6 w-6 mx-auto text-primary mb-1" />
                  <div className="text-sm font-medium">Document Upload</div>
                </div>
                <div className="text-center">
                  <MessageCircle className="h-6 w-6 mx-auto text-primary mb-1" />
                  <div className="text-sm font-medium">Secure Chat</div>
                </div>
                <div className="text-center">
                  <Globe className="h-6 w-6 mx-auto text-primary mb-1" />
                  <div className="text-sm font-medium">24/7 Support</div>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto text-primary mb-1" />
                  <div className="text-sm font-medium">Privacy Protected</div>
                </div>
              </div>

              <Button className="w-full" variant="hero" size="lg">
                Start Your Case
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* For Agencies */}
          <Card className="bg-gradient-card border-border/50 hover:shadow-elevated transition-all duration-300 hover:scale-105 animate-slide-up group" style={{ animationDelay: '200ms' }}>
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Building className="h-8 w-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-card-foreground">
                I'm an Immigration Agency
              </CardTitle>
              <p className="text-muted-foreground">
                Connect with clients and grow your immigration practice
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Find New Clients</h4>
                    <p className="text-sm text-muted-foreground">Access a growing database of immigration cases</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Manage Cases</h4>
                    <p className="text-sm text-muted-foreground">Use professional tools to handle client communications</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-card-foreground">Grow Your Practice</h4>
                    <p className="text-sm text-muted-foreground">Build reputation and expand your client base</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="text-center">
                  <Users className="h-6 w-6 mx-auto text-accent mb-1" />
                  <div className="text-sm font-medium">Client Management</div>
                </div>
                <div className="text-center">
                  <Clock className="h-6 w-6 mx-auto text-accent mb-1" />
                  <div className="text-sm font-medium">Time Tracking</div>
                </div>
                <div className="text-center">
                  <FileText className="h-6 w-6 mx-auto text-accent mb-1" />
                  <div className="text-sm font-medium">Case Files</div>
                </div>
                <div className="text-center">
                  <Shield className="h-6 w-6 mx-auto text-accent mb-1" />
                  <div className="text-sm font-medium">Secure Platform</div>
                </div>
              </div>

              <Button className="w-full" variant="gradient" size="lg">
                Join as Agency
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default UserTypeSelector;