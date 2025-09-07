import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  Recycle, 
  Leaf, 
  Shield, 
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Factory,
  Droplets,
  Wind,
  Trash2
} from 'lucide-react';

const wasteServices = [
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Liquid Waste Treatment",
    description: "Advanced treatment systems for industrial effluents and hazardous liquids",
    features: [
      "Chemical treatment",
      "Biological treatment",
      "Membrane separation",
      "Zero liquid discharge"
    ]
  },
  {
    icon: <Trash2 className="w-8 h-8" />,
    title: "Solid Waste Management",
    description: "Comprehensive solutions for solid waste handling and disposal",
    features: [
      "Waste segregation systems",
      "Compacting & baling",
      "Incineration systems",
      "Landfill management"
    ]
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "Air Emission Control",
    description: "Technologies for controlling and treating air pollutants",
    features: [
      "Scrubber systems",
      "Dust collectors",
      "VOC treatment",
      "Odor control systems"
    ]
  },
  {
    icon: <Recycle className="w-8 h-8" />,
    title: "Resource Recovery",
    description: "Converting waste into valuable resources and energy",
    features: [
      "Material recovery",
      "Energy recovery",
      "Composting systems",
      "Biogas generation"
    ]
  }
];

const industries = [
  {
    title: "Manufacturing",
    wastes: ["Chemical waste", "Metal scraps", "Packaging waste", "Process effluents"],
    solutions: "Integrated waste management systems with recovery options"
  },
  {
    title: "Healthcare",
    wastes: ["Biomedical waste", "Pharmaceutical waste", "Laboratory chemicals", "Sharps"],
    solutions: "Specialized treatment and disposal as per regulatory guidelines"
  },
  {
    title: "Food & Beverage",
    wastes: ["Organic waste", "Packaging materials", "Process wastewater", "Oils & grease"],
    solutions: "Biological treatment and resource recovery systems"
  },
  {
    title: "Chemical Industry",
    wastes: ["Hazardous chemicals", "Solvents", "Heavy metals", "Toxic effluents"],
    solutions: "Advanced chemical treatment and neutralization systems"
  }
];

const compliance = [
  "ISO 14001 Environmental Management",
  "EPA Guidelines Compliance",
  "CPCB Standards Adherence",
  "State Pollution Control Board Norms",
  "Hazardous Waste Management Rules",
  "E-Waste Management Rules"
];

export default function WasteManagement() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background py-24">
          <div className="container-width">
            <div className="max-w-3xl">
              <Badge className="mb-4">Waste Management Solutions</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Sustainable Waste Management for a Cleaner Tomorrow
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive waste management solutions that ensure regulatory compliance, 
                environmental protection, and resource recovery. From hazardous waste treatment 
                to zero-waste initiatives, we handle it all.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/get-quote">
                  <Button size="lg" className="hero-button">
                    Get Waste Audit
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Compliance Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-16 bg-muted/30">
          <div className="container-width">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center space-x-3">
                <Shield className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">100% Compliance</p>
                  <p className="text-sm text-muted-foreground">Regulatory adherence</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Leaf className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">Eco-Friendly</p>
                  <p className="text-sm text-muted-foreground">Sustainable practices</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">Cost Reduction</p>
                  <p className="text-sm text-muted-foreground">Up to 40% savings</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Recycle className="w-10 h-10 text-primary" />
                <div>
                  <p className="font-semibold">Resource Recovery</p>
                  <p className="text-sm text-muted-foreground">Waste to value</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Waste Management Services */}
        <section className="py-20">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Comprehensive Waste Management Services
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                End-to-end solutions for all types of industrial and hazardous waste
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {wasteServices.map((service, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="text-primary">{service.icon}</div>
                      <div className="flex-1">
                        <CardTitle>{service.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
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

        {/* Industry Solutions */}
        <section className="py-20 bg-muted/30">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Industry-Specific Solutions
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Tailored waste management strategies for different industrial sectors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {industries.map((industry, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <CardTitle>{industry.title}</CardTitle>
                      <Factory className="w-6 h-6 text-primary" />
                    </div>
                    <CardDescription>{industry.solutions}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-semibold mb-3">Common Waste Types:</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.wastes.map((waste, idx) => (
                        <Badge key={idx} variant="outline">
                          {waste}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Compliance & Certifications */}
        <section className="py-20">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Compliance & Certifications
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We ensure full compliance with all environmental regulations
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {compliance.map((item, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container-width text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Transform Your Waste Management
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Partner with us for sustainable, compliant, and cost-effective waste management solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-quote">
                <Button size="lg" className="hero-button">
                  Schedule Waste Audit
                </Button>
              </Link>
              <Link to="/resources">
                <Button size="lg" variant="outline">
                  Download Guidelines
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