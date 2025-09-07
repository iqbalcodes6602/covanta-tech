import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, Shield, Wrench, Phone, Calendar, ArrowRight, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const maintenancePackages = [
  {
    name: "Essential",
    price: "₹25,000",
    period: "/month",
    description: "Basic maintenance and support for small to medium installations",
    features: [
      "Quarterly system inspections",
      "Basic troubleshooting support",
      "Email support (48hr response)",
      "Performance monitoring reports",
      "Basic spare parts included",
      "Remote diagnostic access"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "₹50,000",
    period: "/month",
    description: "Comprehensive maintenance for critical operations",
    features: [
      "Monthly system inspections",
      "Priority troubleshooting support",
      "Phone & email support (24hr response)",
      "Advanced performance analytics",
      "Premium spare parts included",
      "On-site emergency response",
      "Preventive maintenance scheduling",
      "System optimization consultations"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "Tailored maintenance solutions for large-scale operations",
    features: [
      "24/7 system monitoring",
      "Dedicated support engineer",
      "Immediate response (4hr guarantee)",
      "Predictive maintenance technology",
      "All spare parts & consumables",
      "Priority on-site service",
      "Custom reporting dashboards",
      "Technology upgrade consultations",
      "Training & certification programs"
    ],
    popular: false
  }
];

const supportServices = [
  {
    icon: Shield,
    title: "24/7 Monitoring",
    description: "Continuous system monitoring with real-time alerts and proactive issue resolution."
  },
  {
    icon: Wrench,
    title: "Preventive Maintenance",
    description: "Scheduled maintenance to prevent issues before they occur, ensuring optimal performance."
  },
  {
    icon: Phone,
    title: "Emergency Response",
    description: "Rapid response team available for critical issues with guaranteed response times."
  },
  {
    icon: Calendar,
    title: "Scheduled Service",
    description: "Regular maintenance visits planned around your operational schedule for minimal disruption."
  }
];

const MaintenanceSupport = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 lg:pt-24 section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Maintenance</span> & Support Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive maintenance programs to keep your environmental technology systems running at peak performance.
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" />
                <span>24/7 Support Available</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>99.9% Uptime Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Support Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From preventive maintenance to emergency response, we ensure your systems operate reliably and efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportServices.map((service, index) => (
              <Card key={index} className="interactive-card text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Packages */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Maintenance Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the maintenance plan that best fits your operational needs and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {maintenancePackages.map((pkg, index) => (
              <Card key={index} className={`interactive-card relative ${pkg.popular ? 'ring-2 ring-primary' : ''}`}>
                {pkg.popular && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary text-white">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                  <div className="text-4xl font-bold text-primary">
                    {pkg.price}<span className="text-lg text-muted-foreground">{pkg.period}</span>
                  </div>
                  <CardDescription className="text-lg">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button className={`w-full ${pkg.popular ? 'hero-button' : ''}`} variant={pkg.popular ? 'default' : 'outline'}>
                      {pkg.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="section-padding">
        <div className="container-width">
          <Card className="interactive-card bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle className="w-8 h-8 text-red-600" />
                    <h3 className="text-2xl font-bold text-red-800">Emergency Support</h3>
                  </div>
                  <p className="text-red-700 mb-6">
                    Critical system failure? Our emergency response team is available 24/7 to get your operations back online quickly.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center gap-2 text-red-700">
                      <CheckCircle className="w-4 h-4 text-red-600" />
                      <span>4-hour guaranteed response time</span>
                    </li>
                    <li className="flex items-center gap-2 text-red-700">
                      <CheckCircle className="w-4 h-4 text-red-600" />
                      <span>On-site technician dispatch</span>
                    </li>
                    <li className="flex items-center gap-2 text-red-700">
                      <CheckCircle className="w-4 h-4 text-red-600" />
                      <span>Emergency parts inventory</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-800 mb-2">Emergency Hotline</div>
                  <div className="text-2xl font-mono text-red-600 mb-6">+91 1800 COVANTA</div>
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <Phone className="mr-2 w-4 h-4" />
                    Call Emergency Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <Card className="interactive-card text-center bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Protect Your Investment</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Don't wait for problems to occur. Secure your operations with our comprehensive maintenance and support services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button className="hero-button">
                    Schedule Maintenance Assessment
                  </Button>
                </Link>
                <Link to="/get-quote">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Get Custom Quote
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MaintenanceSupport;