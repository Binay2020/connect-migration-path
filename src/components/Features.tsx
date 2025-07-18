import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  MessageSquare, 
  Shield, 
  Clock, 
  Users, 
  Search,
  Upload,
  Globe,
  CheckCircle
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: FileText,
      title: "Case Submission",
      description: "Submit your immigration case with detailed forms and document uploads. Tag your case type for better matching.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Search,
      title: "Expert Matching",
      description: "Get matched with qualified immigration agencies based on your case type, location, and specific needs.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: MessageSquare,
      title: "Secure Communication",
      description: "Chat directly with immigration experts through our encrypted messaging system. Share documents safely.",
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      icon: Shield,
      title: "Document Security",
      description: "All your sensitive documents are encrypted and stored securely. Access controlled with advanced permissions.",
      color: "text-warning",
      bgColor: "bg-warning/10"
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Get instant notifications about case updates, document requests, and important deadlines.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Communicate in your preferred language with built-in translation tools and multilingual agents.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">Features</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
            Everything You Need for
            <span className="block text-primary">Immigration Success</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform provides all the tools and features needed to connect immigrants 
            with qualified agencies and streamline the entire process.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border/50 hover:shadow-elevated transition-all duration-300 hover:scale-105 animate-slide-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl font-semibold text-card-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h3>
            <p className="text-lg text-muted-foreground">
              Simple steps to get expert immigration help
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Submit Your Case",
                description: "Create an account and submit your immigration case with relevant documents and details."
              },
              {
                step: "02", 
                title: "Get Matched",
                description: "Our system matches you with qualified immigration agencies based on your specific needs."
              },
              {
                step: "03",
                title: "Receive Guidance",
                description: "Work directly with experts through secure messaging and receive professional guidance."
              }
            ].map((step, index) => (
              <div key={index} className="text-center animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-foreground">{step.step}</span>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-4">{step.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;