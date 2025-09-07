import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Award, 
  Users, 
  Target, 
  Leaf, 
  Shield, 
  Globe,
  CheckCircle,
  Star,
  Heart,
  TrendingUp,
  Zap
} from 'lucide-react';
import teamImage from '@/assets/team-engineers.jpg';
import wasteManagementImage from '@/assets/waste-management.jpg';

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for the highest standards in every project, ensuring quality that exceeds expectations.'
  },
  {
    icon: Heart,
    title: 'Integrity',
    description: 'Honest, transparent relationships built on trust and ethical business practices.'
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Environmental responsibility guides our innovations and solution development.'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Partnership approach with clients to achieve shared goals and mutual success.'
  }
];

const certifications = [
  { name: 'ISO 9001:2015', description: 'Quality Management System' },
  { name: 'ISO 14001:2015', description: 'Environmental Management System' },
  { name: 'MSME Certified', description: 'Government Recognized Enterprise' },
  { name: 'Green Technology', description: 'Sustainable Solutions Provider' },
  { name: 'CPCB Approved', description: 'Central Pollution Control Board' },
  { name: 'OHSAS 18001', description: 'Occupational Health & Safety' }
];

const achievements = [
  { icon: CheckCircle, value: '500+', label: 'Projects Delivered Successfully' },
  { icon: Users, value: '200+', label: 'Satisfied Clients Worldwide' },
  { icon: Award, value: '15+', label: 'Years of Industry Excellence' },
  { icon: TrendingUp, value: '99%', label: 'Client Satisfaction Rate' },
  { icon: Leaf, value: '1M+', label: 'Liters of Water Treated Daily' },
  { icon: Zap, value: '24/7', label: 'Technical Support Available' }
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary text-primary">
              About Covanta Technology
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Building a <span className="gradient-text">Cleaner Future</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              With over 15 years of excellence in clean technology solutions, we're pioneering 
              sustainable innovations that protect our environment while driving business success.
            </p>
          </div>
        </div>
      </section>

      {/* Company Profile */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2009, Covanta Technology Pvt. Ltd. emerged from a vision to revolutionize 
                  the way industries approach cleanliness, waste management, and water treatment. 
                  What started as a small team of passionate engineers has grown into a leading 
                  technology company serving diverse sectors across India and beyond.
                </p>
                <p>
                  Our journey began with a simple belief: that cutting-edge technology and 
                  environmental responsibility can work hand in hand to create solutions that 
                  benefit both business and planet. Today, we're proud to have delivered over 
                  500 successful projects, each one a testament to our commitment to excellence.
                </p>
                <p>
                  From pharmaceutical clean rooms to municipal water treatment plants, our 
                  solutions have helped organizations achieve compliance, reduce costs, and 
                  minimize their environmental footprint. We continue to innovate, ensuring 
                  our clients stay ahead in an ever-evolving regulatory landscape.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={teamImage}
                alt="Covanta Technology Team"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-semibold">4.9/5</span>
                </div>
                <p className="text-sm text-muted-foreground">Client Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Guided by our core principles, we're committed to delivering sustainable 
              technology solutions that create lasting positive impact.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <Card className="text-center p-8">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide innovative, cost-effective, and sustainable clean technology 
                  solutions that enable our clients to achieve operational excellence while 
                  protecting the environment.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="text-center p-8">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading provider of clean technology solutions globally, 
                  recognized for innovation, quality, and commitment to environmental 
                  sustainability.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="text-center p-8">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold">Our Values</h3>
                <p className="text-muted-foreground">
                  Excellence, integrity, sustainability, and collaboration form the 
                  foundation of everything we do, driving us to deliver exceptional 
                  value to our stakeholders.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl hover:bg-white transition-colors">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Director's Message */}
      <section className="section-padding">
        <div className="container-width">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Message from Director</h2>
              <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">MR</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Mudassir Raza</h3>
              <p className="text-muted-foreground">Managing Director & Founder</p>
            </div>
            
            <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5">
              <CardContent className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p className="text-2xl text-foreground font-semibold mb-6">
                  "At Covanta Technology, we believe that innovation and environmental responsibility 
                  are not just business choices—they're moral imperatives."
                </p>
                <p>
                  Since founding this company over a decade ago, I've witnessed the transformative 
                  power of clean technology. Every project we undertake is an opportunity to make 
                  a positive impact on our environment while helping businesses thrive.
                </p>
                <p>
                  Our team's dedication to excellence, combined with our commitment to sustainable 
                  practices, has enabled us to build lasting partnerships with clients who share 
                  our vision for a cleaner future. As we continue to grow, we remain focused on 
                  delivering solutions that exceed expectations and contribute to a more sustainable world.
                </p>
                <p className="text-foreground font-medium">
                  Thank you for trusting us with your clean technology needs. Together, we're 
                  building a better tomorrow.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements & Stats */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Achievements</h2>
            <p className="text-lg text-muted-foreground">
              Numbers that reflect our commitment to excellence and client satisfaction.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold gradient-text">{achievement.value}</div>
                    <p className="text-sm text-muted-foreground">{achievement.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Certifications & Accreditations</h2>
            <p className="text-lg text-muted-foreground">
              Our commitment to quality and compliance is validated by industry-leading certifications.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="space-y-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="font-semibold">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose Covanta Technology?</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Cost-Effective Solutions</h4>
                    <p className="text-muted-foreground">Optimized designs and efficient processes ensure maximum value for your investment.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Leaf className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Sustainable Approach</h4>
                    <p className="text-muted-foreground">Environmentally responsible solutions that reduce your carbon footprint.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Expert Team</h4>
                    <p className="text-muted-foreground">Highly skilled engineers and specialists with deep industry expertise.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">24/7 Support</h4>
                    <p className="text-muted-foreground">Comprehensive after-sales service and maintenance support.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Button className="hero-button">
                  Partner with Us Today
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src={wasteManagementImage}
                alt="Covanta Technology Facility"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;