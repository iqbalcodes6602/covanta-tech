import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowRight, Users, Target, Lightbulb, TrendingUp, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const consultingServices = [
  {
    icon: Target,
    title: "Strategic Planning",
    description: "Comprehensive analysis of your environmental challenges and development of customized solutions.",
    features: ["Environmental Impact Assessment", "Regulatory Compliance Planning", "Cost-Benefit Analysis", "Implementation Roadmap"]
  },
  {
    icon: Lightbulb,
    title: "Technology Assessment",
    description: "Expert evaluation of existing systems and recommendations for optimization and upgrades.",
    features: ["System Performance Analysis", "Technology Gap Assessment", "Upgrade Recommendations", "ROI Projections"]
  },
  {
    icon: Users,
    title: "Training & Development",
    description: "Comprehensive training programs for your team on environmental technology best practices.",
    features: ["Technical Training Programs", "Safety Protocol Training", "Compliance Workshops", "Ongoing Support"]
  },
  {
    icon: TrendingUp,
    title: "Process Optimization",
    description: "Continuous improvement strategies to enhance efficiency and reduce environmental impact.",
    features: ["Process Re-engineering", "Efficiency Optimization", "Waste Reduction Strategies", "Performance Monitoring"]
  }
];

const benefits = [
  "Expert guidance from industry professionals",
  "Customized solutions for your specific needs",
  "Compliance with environmental regulations",
  "Long-term cost savings and efficiency gains",
  "Ongoing support and maintenance",
  "Access to latest technology innovations"
];

const ConsultingServices = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 lg:pt-24 section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Expert <span className="gradient-text">Consulting Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Strategic guidance and technical expertise to optimize your environmental technology investments and operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="hero-button">
                  Schedule Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/get-quote">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Get Custom Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Consulting Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From initial assessment to ongoing optimization, we provide comprehensive consulting services across all aspects of environmental technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {consultingServices.map((service, index) => (
              <Card key={index} className="interactive-card">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent shrink-0" />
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

      {/* Benefits Section */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Why Choose Our <span className="gradient-text">Consulting Services</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our consulting team brings decades of experience in environmental technology, regulatory compliance, and process optimization to help you achieve your sustainability goals.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="interactive-card text-center">
                <CardContent className="p-6">
                  <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
                  <div className="text-2xl font-bold mb-2">24-48hrs</div>
                  <p className="text-sm text-muted-foreground">Initial Assessment Response</p>
                </CardContent>
              </Card>
              <Card className="interactive-card text-center">
                <CardContent className="p-6">
                  <Award className="w-8 h-8 text-accent mx-auto mb-4" />
                  <div className="text-2xl font-bold mb-2">ISO 14001</div>
                  <p className="text-sm text-muted-foreground">Certified Consultants</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-width">
          <Card className="interactive-card text-center bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact us today to discuss your environmental technology needs and discover how our consulting services can help you achieve your goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button className="hero-button">
                    Schedule Free Consultation
                  </Button>
                </Link>
                <Link to="/get-quote">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Request Detailed Quote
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

export default ConsultingServices;