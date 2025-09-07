import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Clock, Users, Award } from 'lucide-react';

const jobOpenings = [
  {
    title: "Senior Environmental Engineer",
    department: "Engineering",
    location: "Mumbai, India",
    type: "Full-time",
    description: "Lead water treatment system design and implementation for industrial clients.",
    requirements: ["B.E./B.Tech in Environmental Engineering", "5+ years experience", "Knowledge of water treatment processes"]
  },
  {
    title: "Clean Room Specialist",
    department: "Operations",
    location: "Pune, India", 
    type: "Full-time",
    description: "Design and maintain clean room facilities for pharmaceutical and semiconductor industries.",
    requirements: ["Engineering degree", "Clean room certification", "3+ years experience"]
  },
  {
    title: "Business Development Manager",
    department: "Sales",
    location: "Delhi, India",
    type: "Full-time",
    description: "Drive business growth and client relationships in industrial environmental solutions.",
    requirements: ["MBA preferred", "5+ years B2B sales", "Technical background advantage"]
  }
];

const benefits = [
  {
    icon: Award,
    title: "Competitive Compensation",
    description: "Market-leading salaries with performance bonuses"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work with industry experts and innovative teams"
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description: "Flexible hours and remote work options"
  },
  {
    icon: MapPin,
    title: "Growth Opportunities",
    description: "Career advancement and skill development programs"
  }
];

const Careers = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 lg:pt-24 section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width">
          <div className="text-center max-w-3xl mx-auto animate-fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Build Your <span className="gradient-text">Career</span> With Us
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Join our team of environmental technology experts and make a meaningful impact on industrial sustainability.
            </p>
            <Button size="lg" className="hero-button">
              View Open Positions
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Work With Covanta?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We offer more than just a job - we provide a platform for professional growth and meaningful work.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="interactive-card text-center">
                <CardHeader>
                  <benefit.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Current Openings</h2>
            <p className="text-xl text-muted-foreground">
              Explore opportunities to grow your career with us.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {jobOpenings.map((job, index) => (
              <Card key={index} className="interactive-card">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <Button className="shrink-0">Apply Now</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{job.description}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {job.requirements.map((req, reqIndex) => (
                        <li key={reqIndex}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Don't See the Right Role?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <Button size="lg" className="hero-button">
              Send Your Resume
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;