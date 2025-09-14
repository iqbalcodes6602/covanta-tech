import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Droplets, 
  Recycle, 
  Shield, 
  Settings, 
  CheckCircle, 
  ArrowRight,
  Wrench,
  LineChart,
  Users,
  Clock,
  Award,
  Zap
} from 'lucide-react';
import waterTreatmentHero from '@/assets/water-treatment-hero.jpg';

const wastewaterServices = [
  {
    title: 'Sewage Treatment Plants (STP)',
    description: 'Complete STP solutions from 1 KLD to 100 KLD capacity for residential and commercial complexes.',
    features: ['MBBR Technology', 'SBR Systems', 'Extended Aeration', 'Membrane Bioreactor'],
    applications: ['Residential Complexes', 'Commercial Buildings', 'Hotels & Hospitals', 'Educational Institutions']
  },
  {
    title: 'Effluent Treatment Plants (ETP)',
    description: 'Industrial wastewater treatment solutions complying with CPCB norms and industry standards.',
    features: ['Chemical Treatment', 'Biological Treatment', 'Advanced Oxidation', 'Zero Liquid Discharge'],
    applications: ['Pharmaceutical Industries', 'Textile Mills', 'Food Processing', 'Chemical Plants']
  },
  {
    title: 'Operation & Maintenance',
    description: 'Comprehensive O&M services ensuring optimal performance and regulatory compliance.',
    features: ['Regular Monitoring', 'Preventive Maintenance', 'Performance Optimization', '24/7 Support'],
    applications: ['Existing STPs/ETPs', 'Municipal Plants', 'Industrial Facilities', 'Commercial Complexes']
  },
  {
    title: 'Plant Upgradation',
    description: 'Retrofitting and upgrading existing plants to meet current environmental standards.',
    features: ['Capacity Enhancement', 'Technology Upgrade', 'Efficiency Improvement', 'Compliance Assurance'],
    applications: ['Old Treatment Plants', 'Non-compliant Systems', 'Capacity Expansion', 'Performance Issues']
  }
];

const waterTreatmentServices = [
  {
    title: 'Water Treatment Plants (WTP)',
    description: 'Complete water purification solutions for industrial and municipal applications.',
    features: ['Multi-stage Filtration', 'Chemical Dosing', 'Clarification Systems', 'Disinfection'],
    applications: ['Industries', 'Municipalities', 'Hospitals', 'Educational Institutions']
  },
  {
    title: 'Reverse Osmosis Plants',
    description: 'High-quality RO systems in various capacities from 500 LPH to industrial scale.',
    features: ['Multi-stage RO', 'Auto Flushing', 'TDS Controllers', 'Remote Monitoring'],
    applications: ['Drinking Water', 'Process Water', 'Pharmaceutical Use', 'Food & Beverage']
  },
  {
    title: 'Water Softener Plants',
    description: 'Ion exchange technology for removing hardness and improving water quality.',
    features: ['Automatic Regeneration', 'Duplex Systems', 'Brine Tank Systems', 'Flow Meters'],
    applications: ['Boiler Feed Water', 'Cooling Towers', 'Process Industries', 'Laundries']
  },
  {
    title: 'UV & Filtration Systems',
    description: 'Advanced disinfection and filtration solutions for safe water supply.',
    features: ['UV Disinfection', 'Multi-media Filters', 'Carbon Filters', 'Microfiltration'],
    applications: ['Water Disinfection', 'Swimming Pools', 'Aquaculture', 'Food Processing']
  }
];

const consultancyServices = [
  {
    title: 'Water Audit & Assessment',
    description: 'Comprehensive evaluation of water usage, quality, and treatment requirements.',
    features: ['Usage Analysis', 'Quality Testing', 'Efficiency Assessment', 'Compliance Review'],
    applications: ['Industrial Facilities', 'Commercial Buildings', 'Municipal Systems', 'Residential Complexes']
  },
  {
    title: 'Design & Engineering',
    description: 'Custom design solutions tailored to specific requirements and site conditions.',
    features: ['Process Design', 'Equipment Selection', 'Layout Planning', '3D Modeling'],
    applications: ['New Projects', 'Plant Expansion', 'System Upgrade', 'Greenfield Sites']
  },
  {
    title: 'Annual Maintenance Contract',
    description: 'Comprehensive maintenance services ensuring optimal performance year-round.',
    features: ['Scheduled Maintenance', 'Emergency Support', 'Spare Parts Supply', 'Performance Reports'],
    applications: ['Treatment Plants', 'Filtration Systems', 'Pumping Stations', 'Control Systems']
  },
  {
    title: 'Turnkey Projects',
    description: 'End-to-end project execution from concept to commissioning and handover.',
    features: ['Project Management', 'Installation & Commissioning', 'Training & Support', 'Warranty Services'],
    applications: ['Complete Plants', 'System Integration', 'Multi-location Projects', 'Complex Installations']
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Consultation & Assessment',
    description: 'Understanding your requirements and conducting site assessment'
  },
  {
    step: '02',
    title: 'Design & Proposal',
    description: 'Custom solution design with detailed technical specifications'
  },
  {
    step: '03',
    title: 'Manufacturing & Testing',
    description: 'Quality manufacturing with rigorous testing protocols'
  },
  {
    step: '04',
    title: 'Installation & Commissioning',
    description: 'Professional installation and system commissioning'
  },
  {
    step: '05',
    title: 'Training & Handover',
    description: 'Operator training and complete documentation handover'
  },
  {
    step: '06',
    title: 'Support & Maintenance',
    description: 'Ongoing technical support and maintenance services'
  }
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="absolute inset-0">
          <img
            src={waterTreatmentHero}
            alt="Water Treatment Facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
        </div>
        
        <div className="relative z-10 container-width section-padding">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge variant="outline" className="mb-4 border-white text-white">
              Our Services
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Comprehensive <span className="text-gradient-animated">Water & Waste</span> Solutions
            </h1>
            <p className="text-xl mb-8 text-white/90 max-w-3xl mx-auto">
              From design to commissioning, maintenance to upgradation - we provide end-to-end 
              solutions for all your water treatment and waste management needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Tabs */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Service Categories</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Specialized expertise across three core service areas, delivering integrated 
              solutions that meet the highest industry standards.
            </p>
          </div>

          <Tabs defaultValue="wastewater" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-12">
              <TabsTrigger value="wastewater" className="flex items-center space-x-2">
                <Recycle className="w-4 h-4" />
                <span>Wastewater Treatment</span>
              </TabsTrigger>
              <TabsTrigger value="water" className="flex items-center space-x-2">
                <Droplets className="w-4 h-4" />
                <span>Water Treatment</span>
              </TabsTrigger>
              <TabsTrigger value="consultancy" className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Consultancy & Support</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="wastewater" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {wastewaterServices.map((service, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Recycle className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{service.description}</p>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Key Features:</h4>
                        <div className="grid grid-cols-2 gap-1">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-1">
                              <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Applications:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.applications.map((app, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="water" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {waterTreatmentServices.map((service, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                          <Droplets className="w-5 h-5 text-accent" />
                        </div>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{service.description}</p>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Key Features:</h4>
                        <div className="grid grid-cols-2 gap-1">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-1">
                              <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Applications:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.applications.map((app, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="consultancy" className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {consultancyServices.map((service, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                          <Settings className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{service.description}</p>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Key Features:</h4>
                        <div className="grid grid-cols-2 gap-1">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-1">
                              <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                              <span className="text-sm">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Applications:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.applications.map((app, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Service Process */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Service Process</h2>
            <p className="text-lg text-muted-foreground">
              A systematic approach ensuring successful project delivery from start to finish.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center p-6 relative">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto text-white font-bold text-lg">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-accent transform -translate-y-1/2" />
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Benefits */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose Our Services?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Proven Expertise</h4>
                    <p className="text-muted-foreground">15+ years of experience delivering successful projects across diverse industries.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Quality Assurance</h4>
                    <p className="text-muted-foreground">ISO certified processes ensuring highest quality standards in every project.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Timely Delivery</h4>
                    <p className="text-muted-foreground">Committed to on-time project completion with minimal disruption to operations.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">24/7 Support</h4>
                    <p className="text-muted-foreground">Round-the-clock technical support and emergency response services.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button className="hero-button">
                  Request Service Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Schedule Consultation
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <Card className="text-center p-6">
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold gradient-text">500+</div>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold gradient-text">200+</div>
                  <p className="text-sm text-muted-foreground">Satisfied Clients</p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold gradient-text">99%</div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </CardContent>
              </Card>
              <Card className="text-center p-6">
                <CardContent className="space-y-2">
                  <div className="text-2xl font-bold gradient-text">24/7</div>
                  <p className="text-sm text-muted-foreground">Support Available</p>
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

export default Services;