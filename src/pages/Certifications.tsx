import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Shield, Leaf, CheckCircle, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    icon: Award,
    title: "ISO 9001:2015",
    category: "Quality Management",
    description: "International standard for quality management systems, ensuring consistent quality in products and services.",
    validUntil: "December 2026",
    features: [
      "Customer satisfaction focus",
      "Process improvement",
      "Risk-based thinking",
      "Performance evaluation"
    ]
  },
  {
    icon: Shield,
    title: "ISO 14001:2015",
    category: "Environmental Management",
    description: "Environmental management system certification demonstrating our commitment to environmental protection.",
    validUntil: "November 2026",
    features: [
      "Environmental compliance",
      "Resource efficiency",
      "Waste reduction",
      "Carbon footprint management"
    ]
  },
  {
    icon: Leaf,
    title: "ISO 45001:2018",
    category: "Occupational Health & Safety",
    description: "International standard for occupational health and safety management systems.",
    validUntil: "October 2026",
    features: [
      "Worker safety",
      "Hazard identification",
      "Risk assessment",
      "Incident prevention"
    ]
  },
  {
    icon: Award,
    title: "ISO 50001:2018",
    category: "Energy Management",
    description: "Energy management system certification for improving energy performance and efficiency.",
    validUntil: "September 2026",
    features: [
      "Energy efficiency",
      "Cost reduction",
      "Sustainable energy use",
      "Performance monitoring"
    ]
  },
  {
    icon: Shield,
    title: "LEED Gold Certification",
    category: "Green Building",
    description: "Leadership in Energy and Environmental Design certification for our manufacturing facilities.",
    validUntil: "Permanent",
    features: [
      "Sustainable site development",
      "Water efficiency",
      "Energy optimization",
      "Indoor environmental quality"
    ]
  },
  {
    icon: Leaf,
    title: "IGBC Green Factory",
    category: "Sustainable Manufacturing",
    description: "Indian Green Building Council certification for environmentally responsible manufacturing.",
    validUntil: "August 2027",
    features: [
      "Green manufacturing processes",
      "Renewable energy usage",
      "Zero waste to landfill",
      "Water conservation"
    ]
  }
];

const accreditations = [
  "National Accreditation Board for Testing and Calibration Laboratories (NABL)",
  "Bureau of Indian Standards (BIS)",
  "Central Pollution Control Board (CPCB) Approved",
  "State Pollution Control Board Certified",
  "GMP (Good Manufacturing Practices) Certified",
  "CE Marking for European Markets"
];

export default function Certifications() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-width text-center">
          <Badge className="mb-4" variant="secondary">Quality Assurance</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Certifications</span> & Accreditations
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Internationally recognized certifications that demonstrate our commitment to 
            quality, safety, and environmental excellence.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <Card key={index} className="hover-lift h-full">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="outline">{cert.category}</Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{cert.description}</p>
                    
                    <div className="flex items-center gap-2 mb-4 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Valid until: {cert.validUntil}</span>
                    </div>
                    
                    <div className="space-y-2">
                      {cert.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-accent" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Additional Accreditations</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Recognized by leading national and international regulatory bodies
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {accreditations.map((acc, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">{acc}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="section-padding">
        <div className="container-width text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5">
            <h3 className="text-2xl font-bold mb-4">Download Certificates</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Access our complete certification portfolio and compliance documents
            </p>
            <Button size="lg" className="hero-button">
              <Download className="mr-2 w-4 h-4" />
              Download All Certificates
            </Button>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}