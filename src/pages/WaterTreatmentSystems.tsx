import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { 
  Droplets, 
  Filter, 
  Beaker, 
  Activity,
  CheckCircle2,
  ArrowRight,
  Factory,
  Home,
  Building,
  Zap
} from 'lucide-react';

const treatmentSystems = [
  {
    icon: <Filter className="w-8 h-8" />,
    title: "Reverse Osmosis Systems",
    description: "High-efficiency membrane filtration for pure water production",
    capacity: "100 - 100,000 LPH",
    applications: ["Pharmaceutical", "Electronics", "Food & Beverage"]
  },
  {
    icon: <Beaker className="w-8 h-8" />,
    title: "Water Softening Plants",
    description: "Ion exchange systems for hardness removal",
    capacity: "500 - 50,000 LPH",
    applications: ["Boiler Feed", "Cooling Towers", "Process Water"]
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Electrodeionization (EDI)",
    description: "Continuous deionization for ultrapure water",
    capacity: "100 - 10,000 LPH",
    applications: ["Semiconductor", "Power Plants", "Pharmaceutical"]
  },
  {
    icon: <Activity className="w-8 h-8" />,
    title: "UV Disinfection Systems",
    description: "Chemical-free water disinfection technology",
    capacity: "50 - 50,000 LPH",
    applications: ["Drinking Water", "Process Water", "Wastewater"]
  }
];

const applications = [
  {
    icon: <Factory className="w-8 h-8" />,
    title: "Industrial Water Treatment",
    description: "Complete water treatment solutions for manufacturing facilities",
    features: [
      "Process water treatment",
      "Cooling water management",
      "Boiler feed water treatment",
      "Wastewater recycling"
    ]
  },
  {
    icon: <Building className="w-8 h-8" />,
    title: "Commercial Water Systems",
    description: "Water treatment for commercial buildings and facilities",
    features: [
      "HVAC water treatment",
      "Drinking water purification",
      "Swimming pool treatment",
      "Greywater recycling"
    ]
  },
  {
    icon: <Home className="w-8 h-8" />,
    title: "Residential Solutions",
    description: "Home water treatment systems for safe, clean water",
    features: [
      "Whole house filtration",
      "Point-of-use systems",
      "Water softening",
      "Iron & manganese removal"
    ]
  }
];

const technologies = [
  "Membrane Filtration",
  "Ion Exchange",
  "Chemical Dosing",
  "Ozonation",
  "Activated Carbon",
  "Ultrafiltration",
  "Nanofiltration",
  "Biological Treatment"
];

export default function WaterTreatmentSystems() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background py-24">
          <div className="container-width">
            <div className="max-w-3xl">
              <Badge className="mb-4">Water Treatment Systems</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Advanced Water Treatment Solutions for Every Need
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                From ultrapure water for critical processes to comprehensive wastewater 
                treatment, we deliver reliable, efficient water treatment systems tailored 
                to your specific requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/get-quote">
                  <Button size="lg" className="hero-button">
                    Get System Quote
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Water Analysis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats */}
        <section className="py-16 bg-muted/30">
          <div className="container-width">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Systems Installed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">99.9%</p>
                <p className="text-sm text-muted-foreground">Purity Achieved</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Systems */}
        <section className="py-20">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Our Water Treatment Systems
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Industry-leading technologies for water purification and treatment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {treatmentSystems.map((system, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="text-primary">{system.icon}</div>
                      <Badge variant="secondary">{system.capacity}</Badge>
                    </div>
                    <CardTitle className="mt-4">{system.title}</CardTitle>
                    <CardDescription>{system.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-semibold mb-2">Applications:</p>
                    <div className="flex flex-wrap gap-2">
                      {system.applications.map((app, idx) => (
                        <Badge key={idx} variant="outline">
                          {app}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="py-20 bg-muted/30">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Solutions for Every Sector
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Customized water treatment solutions for diverse applications
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {applications.map((app, index) => (
                <Card key={index} className="hover-card">
                  <CardHeader>
                    <div className="text-primary mb-4">{app.icon}</div>
                    <CardTitle>{app.title}</CardTitle>
                    <CardDescription>{app.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {app.features.map((feature, idx) => (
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

        {/* Technologies */}
        <section className="py-20">
          <div className="container-width">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Advanced Treatment Technologies
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                We employ cutting-edge technologies for optimal water treatment
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {technologies.map((tech, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm"
                >
                  <Droplets className="w-4 h-4 mr-2" />
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="container-width text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Need a Water Treatment Solution?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let our experts design the perfect water treatment system for your needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-quote">
                <Button size="lg" className="hero-button">
                  Get Free Consultation
                </Button>
              </Link>
              <Link to="/products/catalog">
                <Button size="lg" variant="outline">
                  View Product Catalog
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