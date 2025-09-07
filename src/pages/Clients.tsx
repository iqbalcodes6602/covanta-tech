import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Building2, 
  Users, 
  Award, 
  Star,
  Quote,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Heart,
  Shield,
  Play
} from 'lucide-react';

const clientLogos = [
  'Apollo Hospitals', 'Dr. Reddy\'s Labs', 'Tata Steel', 'Reliance Industries',
  'Maruti Suzuki', 'Godrej Properties', 'DLF Limited', 'Prestige Group',
  'Fortis Healthcare', 'Pune Municipal Corp', 'Indian Railways', 'DRDO',
  'Sobha Limited', 'Karnataka Govt', 'AIIMS Delhi', 'Infosys'
];

const testimonials = [
  {
    id: 1,
    name: 'Dr. Rajesh Kumar',
    position: 'Chief Administrator',
    company: 'Apollo Hospitals Chennai',
    image: '/api/placeholder/64/64',
    rating: 5,
    text: 'Covanta Technology delivered an exceptional water treatment system for our 500-bed facility. The quality of water has improved significantly, and the system operates flawlessly with minimal maintenance. Their after-sales service is outstanding.',
    project: 'Hospital Water Treatment Plant - 5000 LPH',
    metrics: {
      efficiency: '99.5%',
      uptime: '99.9%',
      savings: '30% reduction in operational costs'
    }
  },
  {
    id: 2,
    name: 'Priya Sharma',
    position: 'Environmental Head',
    company: 'Dr. Reddy\'s Laboratories',
    image: '/api/placeholder/64/64',
    rating: 5,
    text: 'The pharmaceutical ETP designed by Covanta has been a game-changer for our manufacturing facility. We achieved complete compliance with CPCB norms and reduced our environmental footprint significantly. Highly recommended for industrial applications.',
    project: 'Pharmaceutical ETP - 25 KLD',
    metrics: {
      compliance: '100%',
      reduction: '95% pollutant removal',
      certification: 'Zero Discharge Certified'
    }
  },
  {
    id: 3,
    name: 'Amit Patel',
    position: 'Project Director',
    company: 'Prestige Group',
    image: '/api/placeholder/64/64',
    rating: 5,
    text: 'Our luxury township project required an integrated water management solution. Covanta delivered a comprehensive system combining STP and RO plants with smart monitoring. The residents are extremely satisfied with the water quality.',
    project: 'Integrated Water Management - 15 KLD + 2000 LPH RO',
    metrics: {
      satisfaction: '98% resident approval',
      recovery: '80% water recycling',
      automation: 'Full smart integration'
    }
  },
  {
    id: 4,
    name: 'Municipal Engineer',
    position: 'Chief Engineer',
    company: 'Pune Municipal Corporation',
    image: '/api/placeholder/64/64',
    rating: 5,
    text: 'The 50 MLD STP project was executed professionally with zero delays. The plant operates efficiently and has helped us meet our smart city goals. The team\'s technical expertise and project management skills are commendable.',
    project: 'Municipal STP - 50 MLD',
    metrics: {
      capacity: '50 Million Liters/Day',
      efficiency: '95% treatment efficiency',
      timeline: 'Delivered on schedule'
    }
  }
];

const partnerBrands = [
  {
    name: 'Grundfos',
    category: 'Pumps & Motors',
    description: 'Premium water technology solutions and intelligent pump systems'
  },
  {
    name: 'Dow Chemical',
    category: 'Membrane Technology',
    description: 'Advanced RO membranes and water treatment chemicals'
  },
  {
    name: 'Siemens',
    category: 'Automation & Control',
    description: 'Industrial automation, SCADA systems, and process control'
  },
  {
    name: 'Alfa Laval',
    category: 'Heat Exchangers',
    description: 'Heat transfer, separation and fluid handling equipment'
  },
  {
    name: 'Pentair',
    category: 'Filtration Systems',
    description: 'Advanced filtration and water treatment solutions'
  },
  {
    name: 'ABB',
    category: 'Electrical Systems',
    description: 'Power systems, drives, and industrial automation solutions'
  }
];

const achievements = [
  {
    icon: Users,
    value: '200+',
    label: 'Happy Clients',
    description: 'Across healthcare, industrial, and municipal sectors'
  },
  {
    icon: Award,
    value: '15+',
    label: 'Industry Awards',
    description: 'Recognition for excellence and innovation'
  },
  {
    icon: TrendingUp,
    value: '99%',
    label: 'Client Retention',
    description: 'Long-term partnerships and repeat business'
  },
  {
    icon: Star,
    value: '4.9/5',
    label: 'Average Rating',
    description: 'Based on client feedback and reviews'
  }
];

const clientSectors = [
  {
    name: 'Healthcare',
    count: '50+',
    description: 'Hospitals, clinics, and medical facilities',
    clients: ['Apollo Hospitals', 'Fortis Healthcare', 'AIIMS', 'Max Healthcare']
  },
  {
    name: 'Real Estate',
    count: '75+',
    description: 'Residential complexes and commercial buildings',
    clients: ['Prestige Group', 'Godrej Properties', 'DLF Limited', 'Sobha Limited']
  },
  {
    name: 'Industrial',
    count: '100+',
    description: 'Manufacturing and processing industries',
    clients: ['Tata Steel', 'Reliance Industries', 'Maruti Suzuki', 'Dr. Reddy\'s Labs']
  },
  {
    name: 'Government',
    count: '25+',
    description: 'Municipal corporations and government institutions',
    clients: ['Pune Municipal Corp', 'Indian Railways', 'DRDO', 'Karnataka Government']
  }
];

const Clients = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Clients & Partners
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Trusted by <span className="gradient-text">Industry Leaders</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Building long-term partnerships with leading organizations across healthcare, 
              industrial, real estate, and government sectors through exceptional service and results.
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold gradient-text">{achievement.value}</div>
                    <div className="text-sm font-medium mb-1">{achievement.label}</div>
                    <div className="text-xs text-muted-foreground">{achievement.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-4">Trusted by Leading Organizations</h2>
            <p className="text-muted-foreground">
              We're proud to serve some of the most respected names in their industries.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {clientLogos.map((client, index) => (
              <div key={index} className="text-center p-4 hover:bg-muted/50 rounded-lg transition-colors">
                <div className="w-20 h-20 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">{client}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from real clients who have experienced the Covanta difference.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="p-8 relative">
                <CardContent className="space-y-6">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Quote className="w-4 h-4 text-primary" />
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  {/* Testimonial Text */}
                  <blockquote className="text-muted-foreground leading-relaxed">
                    "{testimonial.text}"
                  </blockquote>
                  
                  {/* Project Details */}
                  <div className="bg-primary/5 rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">Project: {testimonial.project}</h4>
                    <div className="grid grid-cols-1 gap-2 text-xs text-muted-foreground">
                      {Object.entries(testimonial.metrics).map(([key, value], idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-accent" />
                          <span className="capitalize">{key}: {value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Client Info */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-border">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.position}</div>
                      <div className="text-sm text-primary font-medium">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button className="hero-button">
              <Play className="w-4 h-4 mr-2" />
              Watch Video Testimonials
            </Button>
          </div>
        </div>
      </section>

      {/* Client Sectors */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Serving Diverse Industries</h2>
            <p className="text-lg text-muted-foreground">
              Our expertise spans across multiple sectors with tailored solutions for each industry.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientSectors.map((sector, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl font-bold text-white">{sector.count}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{sector.name}</h3>
                  <p className="text-sm text-muted-foreground">{sector.description}</p>
                  
                  <div className="space-y-1">
                    <h4 className="font-medium text-sm">Notable Clients:</h4>
                    {sector.clients.map((client, idx) => (
                      <div key={idx} className="text-xs text-muted-foreground">{client}</div>
                    ))}
                  </div>
                  
                  <Button size="sm" variant="outline" className="mt-4">
                    View Projects
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Brands */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Strategic Partners</h2>
            <p className="text-lg text-muted-foreground">
              We collaborate with world-class technology partners to deliver best-in-class solutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerBrands.map((partner, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{partner.name}</h3>
                  <Badge variant="outline">{partner.category}</Badge>
                  <p className="text-sm text-muted-foreground">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Metrics */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Client Success Metrics</h2>
            <p className="text-lg text-muted-foreground">
              Our commitment to excellence is reflected in measurable client outcomes.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-600">99%</div>
                <p className="text-sm text-muted-foreground">Client Retention Rate</p>
                <p className="text-xs text-muted-foreground">Long-term partnerships</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-blue-600">100%</div>
                <p className="text-sm text-muted-foreground">On-time Delivery</p>
                <p className="text-xs text-muted-foreground">Project completion rate</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-purple-600">4.9/5</div>
                <p className="text-sm text-muted-foreground">Satisfaction Score</p>
                <p className="text-xs text-muted-foreground">Average client rating</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-orange-600" />
                </div>
                <div className="text-3xl font-bold text-orange-600">85%</div>
                <p className="text-sm text-muted-foreground">Referral Rate</p>
                <p className="text-xs text-muted-foreground">Client recommendations</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent">
        <div className="container-width text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Our Growing Client Family</h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Experience the same level of excellence and dedicated service that has made 
            us the preferred choice for industry leaders across multiple sectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Become Our Client
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Schedule Meeting
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Clients;