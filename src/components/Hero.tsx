import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, FileText, MessageCircle, Shield, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
const Hero = () => {
  const navigate = useNavigate();

  return <section className="relative bg-gradient-hero text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary-glow/80"></div>
      
      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                Trusted by 10,000+ Users Worldwide
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Connect with
                <span className="block text-primary-glow">Immigration Experts</span>
                Instantly
              </h1>
              <p className="text-xl text-primary-foreground/90 max-w-lg">
                Get professional visa and immigration guidance from certified agents. 
                Submit your case, receive expert advice, and navigate your immigration journey with confidence.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 hover:bg-white/20 text-slate-700"
                onClick={() => navigate('/auth/individual')}
              >
                Get Started as Individual
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 hover:bg-white/20 text-slate-700"
                onClick={() => navigate('/auth/agency')}
              >
                Join as an Agency
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-primary-glow" />
                <div className="text-2xl font-bold">10K+</div>
                <div className="text-sm text-primary-foreground/80">Active Users</div>
              </div>
              <div className="text-center">
                <FileText className="h-8 w-8 mx-auto mb-2 text-primary-glow" />
                <div className="text-2xl font-bold">50K+</div>
                <div className="text-sm text-primary-foreground/80">Cases Solved</div>
              </div>
              <div className="text-center">
                <MessageCircle className="h-8 w-8 mx-auto mb-2 text-primary-glow" />
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-primary-foreground/80">Support</div>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-primary-glow" />
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm text-primary-foreground/80">Secure</div>
              </div>
            </div>
          </div>

          <div className="relative animate-slide-up">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img src={heroImage} alt="Immigration consultation" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating testimonial card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elevated animate-float max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Case Approved!</div>
                  <div className="text-sm text-muted-foreground">Sarah M.</div>
                </div>
              </div>
              <p className="text-sm text-card-foreground">
                "Got my student visa approved in just 3 weeks with expert guidance!"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;