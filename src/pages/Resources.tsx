import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Download, 
  BookOpen, 
  FileText, 
  Video, 
  Calendar,
  Search,
  ArrowRight,
  ExternalLink,
  CheckCircle,
  Lightbulb,
  Award,
  Users,
  Clock
} from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'Water Conservation Techniques for Industrial Applications',
    excerpt: 'Explore innovative methods to reduce water consumption and improve efficiency in industrial processes.',
    category: 'Water Conservation',
    readTime: '8 min read',
    date: '2024-01-15',
    author: 'Dr. Priya Sharma',
    tags: ['Conservation', 'Industrial', 'Efficiency'],
    featured: true
  },
  {
    id: 2,
    title: 'Understanding CPCB Guidelines for Wastewater Treatment',
    excerpt: 'Complete guide to Central Pollution Control Board regulations and compliance requirements.',
    category: 'Compliance',
    readTime: '12 min read',
    date: '2024-01-10',
    author: 'Rajesh Kumar',
    tags: ['CPCB', 'Regulations', 'Compliance'],
    featured: true
  },
  {
    id: 3,
    title: 'Green Technology Trends in Water Treatment 2024',
    excerpt: 'Latest sustainable technologies revolutionizing the water treatment industry.',
    category: 'Technology',
    readTime: '10 min read',
    date: '2024-01-05',
    author: 'Amit Patel',
    tags: ['Green Tech', 'Sustainability', 'Innovation'],
    featured: false
  },
  {
    id: 4,
    title: 'STP Design Considerations for Residential Complexes',
    excerpt: 'Key factors to consider when designing sewage treatment plants for residential applications.',
    category: 'Design',
    readTime: '15 min read',
    date: '2023-12-28',
    author: 'Neha Gupta',
    tags: ['STP', 'Design', 'Residential'],
    featured: false
  },
  {
    id: 5,
    title: 'Water Reuse and Recycling Best Practices',
    excerpt: 'Implementing effective water recycling systems for maximum resource utilization.',
    category: 'Water Reuse',
    readTime: '9 min read',
    date: '2023-12-20',
    author: 'Suresh Reddy',
    tags: ['Recycling', 'Reuse', 'Sustainability'],
    featured: false
  },
  {
    id: 6,
    title: 'ROI Analysis of Water Treatment Investments',
    excerpt: 'Financial benefits and return on investment for water treatment infrastructure.',
    category: 'Business',
    readTime: '11 min read',
    date: '2023-12-15',
    author: 'Kavita Singh',
    tags: ['ROI', 'Investment', 'Finance'],
    featured: false
  }
];

const downloads = [
  {
    category: 'Product Brochures',
    items: [
      {
        title: 'Complete STP Solutions Catalog',
        description: 'Comprehensive guide to our sewage treatment plant offerings',
        fileSize: '2.5 MB',
        type: 'PDF',
        downloads: 1250
      },
      {
        title: 'RO Plant Technical Specifications',
        description: 'Detailed technical specs for all RO plant models',
        fileSize: '1.8 MB',
        type: 'PDF',
        downloads: 980
      },
      {
        title: 'ETP Design Guidelines',
        description: 'Engineering guidelines for effluent treatment plant design',
        fileSize: '3.2 MB',
        type: 'PDF',
        downloads: 760
      }
    ]
  },
  {
    category: 'Technical Manuals',
    items: [
      {
        title: 'STP Operation & Maintenance Manual',
        description: 'Complete O&M procedures for sewage treatment plants',
        fileSize: '4.5 MB',
        type: 'PDF',
        downloads: 2100
      },
      {
        title: 'Water Quality Testing Protocols',
        description: 'Standard procedures for water quality analysis',
        fileSize: '1.2 MB',
        type: 'PDF',
        downloads: 890
      },
      {
        title: 'Troubleshooting Guide',
        description: 'Common issues and solutions for treatment systems',
        fileSize: '2.1 MB',
        type: 'PDF',
        downloads: 1450
      }
    ]
  },
  {
    category: 'Compliance Documents',
    items: [
      {
        title: 'CPCB Compliance Checklist',
        description: 'Complete checklist for regulatory compliance',
        fileSize: '0.8 MB',
        type: 'PDF',
        downloads: 1800
      },
      {
        title: 'Environmental Impact Assessment Template',
        description: 'EIA template for water treatment projects',
        fileSize: '1.5 MB',
        type: 'DOC',
        downloads: 650
      },
      {
        title: 'Water Audit Report Format',
        description: 'Standard format for water audit documentation',
        fileSize: '0.9 MB',
        type: 'XLS',
        downloads: 720
      }
    ]
  }
];

const webinars = [
  {
    title: 'Future of Water Treatment Technology',
    date: '2024-02-15',
    time: '3:00 PM IST',
    duration: '60 minutes',
    speaker: 'Dr. Rajesh Kumar, CTO',
    description: 'Explore emerging technologies shaping the future of water treatment.',
    status: 'upcoming',
    registrations: 450
  },
  {
    title: 'Zero Liquid Discharge Implementation',
    date: '2024-01-20',
    time: '2:00 PM IST',
    duration: '45 minutes',
    speaker: 'Priya Sharma, Technical Head',
    description: 'Step-by-step guide to implementing ZLD systems in industries.',
    status: 'recorded',
    views: 2800
  },
  {
    title: 'Smart Water Management Systems',
    date: '2023-12-18',
    time: '4:00 PM IST',
    duration: '50 minutes',
    speaker: 'Amit Patel, Solutions Architect',
    description: 'IoT and AI applications in modern water management.',
    status: 'recorded',
    views: 3200
  }
];

const Resources = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              Resources & Knowledge Center
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Expand Your <span className="gradient-text">Water Treatment</span> Knowledge
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Access our comprehensive library of technical resources, industry insights, 
              and educational content to stay ahead in water treatment technology.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search resources..."
                className="pl-10 pr-4 py-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="section-padding">
        <div className="container-width">
          <Tabs defaultValue="blog" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="blog" className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Blog & Articles</span>
              </TabsTrigger>
              <TabsTrigger value="downloads" className="flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Downloads</span>
              </TabsTrigger>
              <TabsTrigger value="webinars" className="flex items-center space-x-2">
                <Video className="w-4 h-4" />
                <span>Webinars</span>
              </TabsTrigger>
              <TabsTrigger value="compliance" className="flex items-center space-x-2">
                <FileText className="w-4 h-4" />
                <span>Compliance Info</span>
              </TabsTrigger>
            </TabsList>

            {/* Blog & Articles */}
            <TabsContent value="blog" className="space-y-8">
              {/* Featured Posts */}
              <div>
                <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                  {blogPosts.filter(post => post.featured).map((post) => (
                    <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <CardContent className="p-0">
                        <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center">
                          <BookOpen className="w-16 h-16 text-primary" />
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{post.category}</Badge>
                            <span className="text-sm text-muted-foreground">{post.readTime}</span>
                          </div>
                          <h3 className="text-xl font-semibold leading-tight">{post.title}</h3>
                          <p className="text-muted-foreground">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                                <span className="text-xs font-semibold text-primary">
                                  {post.author.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div className="text-sm">
                                <div className="font-medium">{post.author}</div>
                                <div className="text-muted-foreground">{post.date}</div>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              Read More
                              <ArrowRight className="ml-1 w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              {/* All Articles */}
              <div>
                <h2 className="text-2xl font-bold mb-6">All Articles</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blogPosts.map((post) => (
                    <Card key={post.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{post.category}</Badge>
                          <span className="text-xs text-muted-foreground">{post.date}</span>
                        </div>
                        <h3 className="font-semibold leading-tight">{post.title}</h3>
                        <p className="text-sm text-muted-foreground">{post.excerpt}</p>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{post.readTime}</span>
                          <Button size="sm" variant="outline">
                            Read
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Downloads */}
            <TabsContent value="downloads" className="space-y-8">
              {downloads.map((category, index) => (
                <div key={index}>
                  <h2 className="text-2xl font-bold mb-6">{category.category}</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {category.items.map((item, idx) => (
                      <Card key={idx} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6 space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <FileText className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <Badge variant="outline">{item.type}</Badge>
                              <div className="text-sm text-muted-foreground">{item.fileSize}</div>
                            </div>
                          </div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {item.downloads.toLocaleString()} downloads
                            </span>
                            <Button size="sm">
                              <Download className="w-3 h-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* Webinars */}
            <TabsContent value="webinars" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {webinars.map((webinar, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant={webinar.status === 'upcoming' ? 'default' : 'secondary'}>
                          {webinar.status === 'upcoming' ? 'Upcoming' : 'Recorded'}
                        </Badge>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{webinar.duration}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold">{webinar.title}</h3>
                      <p className="text-muted-foreground">{webinar.description}</p>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{webinar.date} at {webinar.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-accent" />
                          <span>Speaker: {webinar.speaker}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>
                            {webinar.status === 'upcoming' 
                              ? `${webinar.registrations} registered`
                              : `${webinar.views} views`
                            }
                          </span>
                        </div>
                      </div>
                      
                      <Button className={`w-full ${webinar.status === 'upcoming' ? 'hero-button' : ''}`}>
                        {webinar.status === 'upcoming' ? 'Register Now' : 'Watch Recording'}
                        {webinar.status === 'upcoming' ? (
                          <Calendar className="ml-2 w-4 h-4" />
                        ) : (
                          <Video className="ml-2 w-4 h-4" />
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Compliance Info */}
            <TabsContent value="compliance" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-2xl font-bold mb-6">CPCB Guidelines</h2>
                  <Card className="p-6">
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">Central Pollution Control Board Norms</h3>
                      </div>
                      <p className="text-muted-foreground">
                        Comprehensive guidelines for water pollution control and treatment standards 
                        as mandated by the Central Pollution Control Board of India.
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent" />
                          <span className="text-sm">Discharge standards for industries</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent" />
                          <span className="text-sm">Water quality parameters</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent" />
                          <span className="text-sm">Monitoring and reporting requirements</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-accent" />
                          <span className="text-sm">Compliance documentation</span>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View CPCB Guidelines
                      </Button>
                    </CardContent>
                  </Card>
                </div>
                
                <div>
                  <h2 className="text-2xl font-bold mb-6">Government Regulations</h2>
                  <div className="space-y-4">
                    <Card className="p-4">
                      <CardContent className="space-y-2">
                        <h4 className="font-semibold">Water (Prevention and Control of Pollution) Act, 1974</h4>
                        <p className="text-sm text-muted-foreground">
                          Legal framework for water pollution prevention and control in India.
                        </p>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                    
                    <Card className="p-4">
                      <CardContent className="space-y-2">
                        <h4 className="font-semibold">Environment Protection Act, 1986</h4>
                        <p className="text-sm text-muted-foreground">
                          Environmental protection and improvement regulations.
                        </p>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                    
                    <Card className="p-4">
                      <CardContent className="space-y-2">
                        <h4 className="font-semibold">National Water Policy 2012</h4>
                        <p className="text-sm text-muted-foreground">
                          National framework for water resource management.
                        </p>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                    
                    <Card className="p-4">
                      <CardContent className="space-y-2">
                        <h4 className="font-semibold">Swachh Bharat Mission Guidelines</h4>
                        <p className="text-sm text-muted-foreground">
                          Sanitation and waste management guidelines.
                        </p>
                        <Button size="sm" variant="outline">
                          Learn More
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Knowledge Hub CTA */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <Card className="p-12 text-center bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Need Expert Consultation?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Can't find what you're looking for? Our technical experts are ready to provide 
                personalized guidance and answer your specific questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="hero-button">
                  Schedule Consultation
                  <Calendar className="ml-2 w-4 h-4" />
                </Button>
                <Button variant="outline">
                  Contact Technical Team
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Resources;