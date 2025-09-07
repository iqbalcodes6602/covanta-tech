import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Wind, 
  Droplets, 
  Gauge, 
  CheckCircle2,
  ArrowRight,
  Factory,
  Building2,
  Microscope,
  Cpu
} from 'lucide-react';

const industries = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Semiconductor Manufacturing",
    description: "ISO Class 1-3 cleanrooms for wafer fabrication and microelectronics",
    standards: ["ISO 14644-1", "Fed Std 209E"]
  },
  {
    icon: <Microscope className="w-8 h-8" />,
    title: "Pharmaceutical & Biotech",
    description: "GMP-compliant cleanrooms for drug manufacturing and research",
    standards: ["EU GMP", "FDA cGMP", "ISO 14644"]
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Healthcare Facilities",
    description: "Operating theatres and sterile processing departments",
    standards: ["ASHRAE 170", "ISO 14644-7"]
  },
  {
    icon: <Factory className="w-8 h-8" />,
    title: "Food & Beverage",
    description: "Controlled environments for food processing and packaging",
    standards: ["HACCP", "ISO 22000", "BRC"]
  }
];

const solutions = [
  {
    title: "Modular Cleanroom Systems",
    description: "Flexible, scalable cleanroom solutions that can be easily reconfigured as your needs change",
    features: [
      "Prefabricated wall panels",
      "Integrated HVAC systems",
      "Quick installation",
      "Cost-effective expansion"
    ]
  },
  {
    title: "HEPA & ULPA Filtration",
    description: "Advanced air filtration systems ensuring particle-free environments",
    features: [
      "99.97% efficiency at 0.3 microns",
      "Low pressure drop design",
      "Energy-efficient operation",
      "Real-time monitoring"
    ]
  },
  {
    title: "Environmental Monitoring",
    description: "Comprehensive monitoring and control systems for critical parameters",
    features: [
      "Particle counting",
      "Temperature & humidity control",
      "Pressure differential monitoring",
      "Data logging & reporting"
    ]
  },
  {
    title: "Pass-Through Systems",
    description: "Material transfer solutions maintaining cleanroom integrity",
    features: [
      "Interlocked door systems",
      "UV sterilization options",
      "Custom sizing available",
      "GMP-compliant design"
    ]
  }
];

export default function CleanRoomSolutions() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background py-24">
          <div className="container-width">
            <div className="max-w-3xl">
              <Badge className="mb-4">Clean Room Solutions</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Advanced Clean Room Technologies for Critical Environments
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Design, build, and maintain ISO-certified cleanrooms with our comprehensive 
                solutions. From modular systems to turnkey projects, we ensure your facility 
                meets the highest standards of contamination control.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/get-quote">
                  <Button size="lg" className="hero-button">
                    Get Custom Solution
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Schedule Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-16 bg-muted/30">
          <div className="container-width">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center space-x-3">
                <Shield className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">ISO Certified</p>
                  <p className="text-sm text-muted-foreground">Class 1-9 cleanrooms</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Wind className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">HEPA Filtration</p>
                  <p className="text-sm text-muted-foreground">99.97% efficiency</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Droplets className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">Humidity Control</p>
                  <p className="text-sm text-muted-foreground">±2% RH precision</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Gauge className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">Pressure Control</p>
                  <p className="text-sm text-muted-foreground">Cascading differentials</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-20">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Industries We Serve
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Tailored cleanroom solutions for diverse industries with specific regulatory requirements
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <div className="text-primary mb-4">{industry.icon}</div>
                    <CardTitle className="text-lg">{industry.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="mb-4">
                      {industry.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2">
                      {industry.standards.map((standard, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {standard}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Solutions */}
        <section className="py-20 bg-muted/30">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Comprehensive Clean Room Solutions
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From design to validation, we provide end-to-end cleanroom solutions
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {solutions.map((solution, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <CardTitle>{solution.title}</CardTitle>
                    <CardDescription>{solution.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {solution.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container-width text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ready to Build Your Clean Room?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get expert consultation and custom solutions for your cleanroom requirements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-quote">
                <Button size="lg" className="hero-button">
                  Request Quote
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Talk to Expert
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}