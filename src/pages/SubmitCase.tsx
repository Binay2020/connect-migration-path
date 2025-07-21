import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { 
  Upload, 
  FileText, 
  X, 
  Globe,
  ArrowLeft,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const SubmitCase = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [caseType, setCaseType] = useState("");
  const [urgency, setUrgency] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isPublic, setIsPublic] = useState(true);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setUploadedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to submit a case.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData(e.target as HTMLFormElement);
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const currentCountry = formData.get('currentCountry') as string;
    const destinationCountry = formData.get('destinationCountry') as string;

    try {
      const { data, error } = await supabase
        .from('cases')
        .insert({
          user_id: user.id,
          title: title || `${caseType} Application`,
          case_type: caseType,
          urgency,
          description,
          current_country: currentCountry,
          destination_country: destinationCountry,
          is_public: isPublic,
        })
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Case Submitted Successfully!",
        description: "Your case has been submitted and will be reviewed by qualified agencies.",
      });

      // Navigate to the newly created case
      navigate(`/case/${data.id}`);
    } catch (error) {
      console.error('Error submitting case:', error);
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your case. Please try again.",
        variant: "destructive",
      });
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
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Submit New Case</h1>
            <p className="text-muted-foreground">
              Provide detailed information about your immigration needs to get matched with qualified experts.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Case Type and Basic Info */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Case Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="caseType">Case Type *</Label>
                    <Select value={caseType} onValueChange={setCaseType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select case type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student-visa">Student Visa</SelectItem>
                        <SelectItem value="work-permit">Work Permit</SelectItem>
                        <SelectItem value="family-visa">Family Reunification</SelectItem>
                        <SelectItem value="tourist-visa">Tourist Visa</SelectItem>
                        <SelectItem value="pr-application">Permanent Residence</SelectItem>
                        <SelectItem value="citizenship">Citizenship Application</SelectItem>
                        <SelectItem value="visa-extension">Visa Extension</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="urgency">Urgency Level *</Label>
                    <Select value={urgency} onValueChange={setUrgency}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select urgency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - No immediate deadline</SelectItem>
                        <SelectItem value="medium">Medium - Within 3 months</SelectItem>
                        <SelectItem value="high">High - Within 1 month</SelectItem>
                        <SelectItem value="urgent">Urgent - Within 2 weeks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="currentCountry">Current Country *</Label>
                    <Input id="currentCountry" name="currentCountry" placeholder="Where are you currently located?" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="destinationCountry">Destination Country *</Label>
                    <Input id="destinationCountry" name="destinationCountry" placeholder="Where do you want to go?" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Case Title *</Label>
                  <Input 
                    id="title"
                    name="title"
                    placeholder="Brief title for your case (e.g., 'Student Visa for Master's Program')" 
                  />
                </div>
              </CardContent>
            </Card>

            {/* Detailed Description */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Case Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="description">Detailed Description *</Label>
                  <Textarea 
                    id="description"
                    name="description"
                    placeholder="Please provide a detailed description of your situation, including timeline, specific requirements, and any challenges you're facing..."
                    className="min-h-32"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="previousExperience">Previous Immigration Experience</Label>
                  <Textarea 
                    id="previousExperience"
                    placeholder="Have you applied for visas before? Any rejections or approvals? Please share your immigration history..."
                    className="min-h-24"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="deadline">Preferred Deadline</Label>
                    <Input id="deadline" type="date" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range (USD)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-500">Under $500</SelectItem>
                        <SelectItem value="500-1000">$500 - $1,000</SelectItem>
                        <SelectItem value="1000-2500">$1,000 - $2,500</SelectItem>
                        <SelectItem value="2500-5000">$2,500 - $5,000</SelectItem>
                        <SelectItem value="over-5000">Over $5,000</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Upload */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Supporting Documents
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <div className="space-y-2">
                    <p className="text-lg font-medium">Upload your documents</p>
                    <p className="text-sm text-muted-foreground">
                      Drag and drop files here, or click to browse
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Supports: PDF, JPG, PNG, DOC, DOCX (Max 10MB each)
                    </p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-medium">Uploaded Files ({uploadedFiles.length})</h4>
                    <div className="space-y-2">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{file.name}</span>
                            <span className="text-xs text-muted-foreground">
                              ({(file.size / 1024 / 1024).toFixed(1)} MB)
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFile(index)}
                            type="button"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    Recommended Documents
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Passport (current and previous if applicable)</li>
                    <li>• Educational certificates and transcripts</li>
                    <li>• Employment letters or job offers</li>
                    <li>• Financial statements or proof of funds</li>
                    <li>• Language test results (IELTS, TOEFL, etc.)</li>
                    <li>• Marriage certificate (if applicable)</li>
                    <li>• Any previous visa applications or rejections</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Privacy and Submission */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-3">
                  <Checkbox 
                    id="isPublic" 
                    checked={isPublic}
                    onCheckedChange={(checked) => setIsPublic(checked as boolean)}
                  />
                  <div className="space-y-1">
                    <Label htmlFor="isPublic" className="font-medium">
                      Make this case visible to all qualified agencies
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      When enabled, any qualified immigration agency can view and respond to your case. 
                      When disabled, you'll need to directly contact specific agencies.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox id="terms" />
                  <div className="space-y-1">
                    <Label htmlFor="terms" className="font-medium">
                      I agree to the Terms of Service and Privacy Policy *
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      By submitting this case, you agree to our terms and conditions.
                    </p>
                  </div>
                </div>

                <div className="bg-success/10 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                    <div>
                      <h4 className="font-medium text-success-foreground">What happens next?</h4>
                      <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                        <li>1. Your case will be reviewed by our system</li>
                        <li>2. Qualified agencies will be notified within 24 hours</li>
                        <li>3. You'll receive responses from interested agencies</li>
                        <li>4. You can choose which agency to work with</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" asChild>
                    <Link to="/immigrant-dashboard">
                      Cancel
                    </Link>
                  </Button>
                  <Button type="submit" variant="hero" className="flex-1">
                    Submit Case
                  </Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitCase;