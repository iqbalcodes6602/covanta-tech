import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, 
  Calendar, 
  Building, 
  Droplets, 
  Users, 
  Award,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  TrendingUp,
  Shield,
  Leaf
} from 'lucide-react';
import stpFacility from '@/assets/stp-facility.jpg';
import wasteManagement from '@/assets/waste-management.jpg';
import heroCleanroom from '@/assets/hero-cleanroom.jpg';

const featuredProjects = [
  {
    id: 1,
    title: 'Smart City STP - Pune Municipal Corporation',
    location: 'Pune, Maharashtra',
    capacity: '50 MLD',
    technology: 'Advanced SBR with Tertiary Treatment',
    client: 'Pune Municipal Corporation',
    status: 'Completed',
    year: '2023',
    image: stpFacility,
    description: 'Large-scale municipal sewage treatment plant with advanced biological treatment and water reuse capabilities.',
    highlights: [
      '50 MLD treatment capacity',
      'Zero liquid discharge achieved',
      '85% water recovery for irrigation',
      'Automated SCADA control system',
      'Complies with CPCB norms'
    ],
    sector: 'Municipal',
    beforeAfter: {
      before: 'BOD: 350 mg/L, COD: 580 mg/L, TSS: 400 mg/L',
      after: 'BOD: <10 mg/L, COD: <50 mg/L, TSS: <20 mg/L'
    }
  },
  {
    id: 2,
    title: 'Pharmaceutical ETP - Dr. Reddy\'s Laboratories',
    location: 'Hyderabad, Telangana',
    capacity: '25 KLD',
    technology: 'Multi-stage Chemical + Biological Treatment',
    client: 'Dr. Reddy\'s Laboratories',
    status: 'Operational',
    year: '2022',
    image: wasteManagement,
    description: 'Specialized effluent treatment for pharmaceutical manufacturing with advanced chemical treatment processes.',
    highlights: [
      'Complex pharmaceutical waste treatment',
      'Heavy metal removal system',
      'Automated chemical dosing',
      'Real-time monitoring system',
      'Zero environmental impact'
    ],
    sector: 'Pharmaceutical',
    beforeAfter: {
      before: 'COD: 5000 mg/L, Heavy Metals: 50 ppm, pH: 2.5',
      after: 'COD: <100 mg/L, Heavy Metals: <1 ppm, pH: 6.5-8.5'
    }
  },
  {
    id: 3,
    title: 'Integrated Water Treatment - Prestige Group',
    location: 'Bangalore, Karnataka',
    capacity: '15 KLD STP + 2000 LPH RO',
    technology: 'MBBR + Multi-stage RO',
    client: 'Prestige Group',
    status: 'Ongoing',
    year: '2024',
    image: heroCleanroom,
    description: 'Complete water management solution for luxury residential township with STP and drinking water systems.',
    highlights: [
      'Integrated STP and RO plant',
      'Smart water management system',
      'Mobile app monitoring',
      'Water recycling for landscaping',
      '500+ apartments served'
    ],
    sector: 'Real Estate',
    beforeAfter: {
      before: 'Raw water TDS: 800 ppm, Sewage load: 15 KLD',
      after: 'Drinking water TDS: 150 ppm, Treated water: <10 mg/L BOD'
    }
  }
];

const allProjects = [
  // Healthcare
  {
    title: 'Apollo Hospital - Comprehensive WTP',
    location: 'Chennai, Tamil Nadu',
    capacity: '5000 LPH',
    sector: 'Healthcare',
    year: '2023',
    status: 'Completed',
    client: 'Apollo Hospitals'
  },
  {
    title: 'Fortis Healthcare - STP & RO System',
    location: 'Mumbai, Maharashtra',
    capacity: '10 KLD + 1000 LPH',
    sector: 'Healthcare',
    year: '2022',
    status: 'Operational',
    client: 'Fortis Healthcare'
  },
  {
    title: 'AIIMS Delhi - Laboratory WTP',
    location: 'New Delhi',
    capacity: '2000 LPH',
    sector: 'Healthcare',
    year: '2023',
    status: 'Completed',
    client: 'AIIMS Delhi'
  },
  
  // Real Estate
  {
    title: 'Godrej Properties - Township STP',
    location: 'Pune, Maharashtra',
    capacity: '20 KLD',
    sector: 'Real Estate',
    year: '2023',
    status: 'Operational',
    client: 'Godrej Properties'
  },
  {
    title: 'DLF Cyber City - Integrated Systems',
    location: 'Gurgaon, Haryana',
    capacity: '30 KLD + 5000 LPH',
    sector: 'Real Estate',
    year: '2022',
    status: 'Operational',
    client: 'DLF Limited'
  },
  {
    title: 'Sobha Limited - Residential Complex',
    location: 'Bangalore, Karnataka',
    capacity: '12 KLD',
    sector: 'Real Estate',
    year: '2024',
    status: 'Under Construction',
    client: 'Sobha Limited'
  },
  
  // Industrial
  {
    title: 'Tata Steel - Industrial ETP',
    location: 'Jamshedpur, Jharkhand',
    capacity: '100 KLD',
    sector: 'Industrial',
    year: '2022',
    status: 'Operational',
    client: 'Tata Steel'
  },
  {
    title: 'Maruti Suzuki - Manufacturing Plant WTP',
    location: 'Gurgaon, Haryana',
    capacity: '15000 LPH',
    sector: 'Industrial',
    year: '2023',
    status: 'Completed',
    client: 'Maruti Suzuki'
  },
  {
    title: 'Reliance Industries - Petrochemical ETP',
    location: 'Jamnagar, Gujarat',
    capacity: '200 KLD',
    sector: 'Industrial',
    year: '2021',
    status: 'Operational',
    client: 'Reliance Industries'
  },
  
  // Government
  {
    title: 'Karnataka Government - District Hospital',
    location: 'Mysore, Karnataka',
    capacity: '8 KLD + 1500 LPH',
    sector: 'Government',
    year: '2023',
    status: 'Completed',
    client: 'Karnataka Health Dept.'
  },
  {
    title: 'Railway Station - Passenger Amenities',
    location: 'Ahmedabad, Gujarat',
    capacity: '25 KLD',
    sector: 'Government',
    year: '2022',
    status: 'Operational',
    client: 'Indian Railways'
  },
  {
    title: 'DRDO Laboratory - Specialized Treatment',
    location: 'Pune, Maharashtra',
    capacity: '3 KLD',
    sector: 'Government',
    year: '2024',
    status: 'Ongoing',
    client: 'DRDO'
  }
];

const stats = [
  { icon: CheckCircle, value: '500+', label: 'Projects Completed' },
  { icon: Users, value: '200+', label: 'Satisfied Clients' },
  { icon: TrendingUp, value: '99%', label: 'Success Rate' },
  { icon: Award, value: '15+', label: 'Awards Won' }
];

const Projects = () => {
  const sectors = ['All', 'Healthcare', 'Real Estate', 'Industrial', 'Government'];
  
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Projects & Case Studies
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Transforming <span className="gradient-text">Industries</span> Worldwide
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover how our innovative water and waste treatment solutions have 
              delivered measurable results across diverse sectors and geographies.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Case Studies</h2>
            <p className="text-lg text-muted-foreground">
              In-depth look at our most impactful projects with detailed before & after analysis.
            </p>
          </div>
          
          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <Badge variant="outline" className="mb-4">
                    {project.sector} • {project.year}
                  </Badge>
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="text-sm">{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Droplets className="w-4 h-4 text-accent" />
                      <span className="text-sm">{project.capacity}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-primary" />
                      <span className="text-sm">{project.client}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span className="text-sm">{project.status}</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Key Highlights:</h4>
                    <div className="space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-sm">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold mb-2 flex items-center">
                      <TrendingUp className="w-4 h-4 mr-2 text-primary" />
                      Treatment Results
                    </h4>
                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div>
                        <span className="text-red-600 font-medium">Before: </span>
                        <span className="text-muted-foreground">{project.beforeAfter.before}</span>
                      </div>
                      <div>
                        <span className="text-green-600 font-medium">After: </span>
                        <span className="text-muted-foreground">{project.beforeAfter.after}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button>
                      View Full Case Study
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline">
                      Similar Projects
                    </Button>
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-white/90 text-primary">
                        {project.technology}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Complete Project Portfolio</h2>
            <p className="text-lg text-muted-foreground">
              Browse our extensive portfolio of successful installations across various sectors.
            </p>
          </div>
          
          <Tabs defaultValue="All" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              {sectors.map((sector) => (
                <TabsTrigger key={sector} value={sector}>
                  {sector}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {sectors.map((sector) => (
              <TabsContent key={sector} value={sector}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {allProjects
                    .filter(project => sector === 'All' || project.sector === sector)
                    .map((project, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <CardContent className="space-y-4">
                        <div className="flex items-start justify-between">
                          <Badge variant="outline" className={`
                            ${project.sector === 'Healthcare' ? 'border-red-500 text-red-500' : ''}
                            ${project.sector === 'Real Estate' ? 'border-blue-500 text-blue-500' : ''}
                            ${project.sector === 'Industrial' ? 'border-orange-500 text-orange-500' : ''}
                            ${project.sector === 'Government' ? 'border-green-500 text-green-500' : ''}
                          `}>
                            {project.sector}
                          </Badge>
                          <Badge variant="secondary" className={`
                            ${project.status === 'Completed' ? 'bg-green-100 text-green-700' : ''}
                            ${project.status === 'Operational' ? 'bg-blue-100 text-blue-700' : ''}
                            ${project.status === 'Ongoing' || project.status === 'Under Construction' ? 'bg-orange-100 text-orange-700' : ''}
                          `}>
                            {project.status}
                          </Badge>
                        </div>
                        
                        <h3 className="font-semibold text-lg leading-tight">{project.title}</h3>
                        
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4" />
                            <span>{project.location}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Droplets className="w-4 h-4" />
                            <span>{project.capacity}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Building className="w-4 h-4" />
                            <span>{project.client}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{project.year}</span>
                          </div>
                        </div>
                        
                        <Button size="sm" variant="outline" className="w-full">
                          View Details
                          <ArrowRight className="ml-2 w-3 h-3" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Impact</h2>
            <p className="text-lg text-muted-foreground">
              Measurable results that demonstrate our commitment to excellence and sustainability.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Droplets className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold gradient-text">10M+</div>
                <p className="text-sm text-muted-foreground">Liters Treated Daily</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Leaf className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl font-bold gradient-text">75%</div>
                <p className="text-sm text-muted-foreground">Average Water Recovery</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold gradient-text">100%</div>
                <p className="text-sm text-muted-foreground">Compliance Rate</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <div className="text-3xl font-bold gradient-text">5M+</div>
                <p className="text-sm text-muted-foreground">People Served</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-accent">
        <div className="container-width text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
            Join our growing list of satisfied clients and experience the difference 
            that quality engineering and dedicated service can make.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Discuss Your Project
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Download Portfolio
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;