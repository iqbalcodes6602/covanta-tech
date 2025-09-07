import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Calculator, FileText, Clock, CheckCircle, ArrowRight, Users, Award } from 'lucide-react';

const services = [
  { id: 'cleanroom', name: 'Clean Room Solutions', category: 'Equipment' },
  { id: 'water-treatment', name: 'Water Treatment Systems', category: 'Equipment' },
  { id: 'waste-management', name: 'Waste Management Systems', category: 'Equipment' },
  { id: 'consulting', name: 'Consulting Services', category: 'Services' },
  { id: 'maintenance', name: 'Maintenance & Support', category: 'Services' },
  { id: 'training', name: 'Training Programs', category: 'Services' }
];

const projectScales = [
  { value: 'small', label: 'Small Scale (< ₹50 Lakhs)', description: 'Pilot projects or small installations' },
  { value: 'medium', label: 'Medium Scale (₹50L - ₹5 Crores)', description: 'Standard commercial installations' },
  { value: 'large', label: 'Large Scale (₹5 - ₹50 Crores)', description: 'Major industrial projects' },
  { value: 'enterprise', label: 'Enterprise (> ₹50 Crores)', description: 'Multi-site or complex installations' }
];

const benefits = [
  {
    icon: Clock,
    title: "Quick Response",
    description: "Detailed quote within 24-48 hours"
  },
  {
    icon: Calculator,
    title: "Accurate Pricing",
    description: "Transparent, competitive pricing with no hidden costs"
  },
  {
    icon: Users,
    title: "Expert Consultation",
    description: "Free consultation with technical experts"
  },
  {
    icon: Award,
    title: "Custom Solutions",
    description: "Tailored solutions for your specific requirements"
  }
];

const GetQuote = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 lg:pt-24 section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Get Your <span className="gradient-text">Custom Quote</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Tell us about your project requirements and receive a detailed, competitive quote tailored to your needs.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center">
                  <benefit.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-sm font-semibold">{benefit.title}</div>
                  <div className="text-xs text-muted-foreground">{benefit.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="interactive-card">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <FileText className="w-6 h-6 text-primary" />
                    Project Details
                  </CardTitle>
                  <CardDescription>
                    Please provide detailed information about your project to help us create an accurate quote.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Contact Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="John" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Doe" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input id="email" type="email" placeholder="john@company.com" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input id="phone" type="tel" placeholder="+91 98765 43210" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="company">Company/Organization *</Label>
                      <Input id="company" placeholder="Your Company Name" required />
                    </div>
                  </div>

                  {/* Project Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Project Information</h3>
                    <div className="space-y-2">
                      <Label htmlFor="projectTitle">Project Title *</Label>
                      <Input id="projectTitle" placeholder="Brief title for your project" required />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry/Sector</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pharmaceutical">Pharmaceutical</SelectItem>
                          <SelectItem value="biotechnology">Biotechnology</SelectItem>
                          <SelectItem value="electronics">Electronics</SelectItem>
                          <SelectItem value="food-beverage">Food & Beverage</SelectItem>
                          <SelectItem value="chemical">Chemical Processing</SelectItem>
                          <SelectItem value="manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="research">Research & Development</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Project Location</Label>
                      <Input id="location" placeholder="City, State" />
                    </div>
                  </div>

                  {/* Services Required */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Services Required *</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {services.map((service) => (
                        <div key={service.id} className="flex items-center space-x-2">
                          <Checkbox id={service.id} />
                          <Label htmlFor={service.id} className="text-sm font-normal">
                            {service.name}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Scale */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Project Scale *</h3>
                    <RadioGroup defaultValue="" className="space-y-3">
                      {projectScales.map((scale) => (
                        <div key={scale.value} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50">
                          <RadioGroupItem value={scale.value} id={scale.value} />
                          <div className="flex-1">
                            <Label htmlFor={scale.value} className="text-sm font-medium cursor-pointer">
                              {scale.label}
                            </Label>
                            <p className="text-xs text-muted-foreground">{scale.description}</p>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Timeline */}
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Project Timeline</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="When do you need this completed?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate (&lt; 1 month)</SelectItem>
                        <SelectItem value="short">Short term (1-3 months)</SelectItem>
                        <SelectItem value="medium">Medium term (3-6 months)</SelectItem>
                        <SelectItem value="long">Long term (6+ months)</SelectItem>
                        <SelectItem value="planning">Still in planning phase</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Project Description *</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Please provide detailed information about your requirements, specifications, goals, and any specific challenges you need to address..."
                      className="min-h-[120px]"
                      required
                    />
                  </div>

                  {/* Additional Requirements */}
                  <div className="space-y-2">
                    <Label htmlFor="additional">Additional Requirements</Label>
                    <Textarea 
                      id="additional" 
                      placeholder="Any additional information, special requirements, or questions..."
                      className="min-h-[80px]"
                    />
                  </div>

                  <Button className="w-full hero-button text-lg py-6">
                    <FileText className="w-5 h-5 mr-2" />
                    Submit Quote Request
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Process Steps */}
              <Card className="interactive-card">
                <CardHeader>
                  <CardTitle>Quote Process</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                    <div>
                      <div className="font-medium">Submit Request</div>
                      <div className="text-sm text-muted-foreground">Complete the detailed form</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                    <div>
                      <div className="font-medium">Expert Review</div>
                      <div className="text-sm text-muted-foreground">Our team analyzes your requirements</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                    <div>
                      <div className="font-medium">Detailed Quote</div>
                      <div className="text-sm text-muted-foreground">Receive comprehensive pricing</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">4</div>
                    <div>
                      <div className="font-medium">Consultation</div>
                      <div className="text-sm text-muted-foreground">Discuss and refine the proposal</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* What's Included */}
              <Card className="interactive-card">
                <CardHeader>
                  <CardTitle>What's Included</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Detailed cost breakdown</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Technical specifications</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Implementation timeline</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Support and maintenance options</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    <span className="text-sm">Free consultation session</span>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="interactive-card bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Need Help?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our experts are here to assist you with your quote request.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>📞 +91 80 1234 5678</div>
                    <div>✉️ quotes@covanta.in</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GetQuote;