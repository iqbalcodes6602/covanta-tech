import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const teamMembers = [
  {
    name: "Dr. Rajesh Kumar",
    position: "Chief Executive Officer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    bio: "Over 25 years of experience in environmental technology and sustainable solutions.",
    expertise: ["Strategic Planning", "Environmental Policy", "Innovation"],
    linkedin: "#",
    email: "rajesh.kumar@covantatech.com"
  },
  {
    name: "Priya Sharma",
    position: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    bio: "PhD in Environmental Engineering with expertise in clean room technology and water treatment systems.",
    expertise: ["Clean Room Design", "R&D", "Process Optimization"],
    linkedin: "#",
    email: "priya.sharma@covantatech.com"
  },
  {
    name: "Arun Patel",
    position: "Head of Operations",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    bio: "15+ years managing large-scale environmental projects across India and Southeast Asia.",
    expertise: ["Project Management", "Quality Control", "Supply Chain"],
    linkedin: "#",
    email: "arun.patel@covantatech.com"
  },
  {
    name: "Sneha Reddy",
    position: "Director of Sustainability",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    bio: "Leading our commitment to carbon neutrality and circular economy principles.",
    expertise: ["ESG Strategy", "Carbon Footprint", "Sustainability Reporting"],
    linkedin: "#",
    email: "sneha.reddy@covantatech.com"
  },
  {
    name: "Vikram Singh",
    position: "Head of Sales & Marketing",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Building strategic partnerships and expanding market presence across industries.",
    expertise: ["Business Development", "Strategic Partnerships", "Market Analysis"],
    linkedin: "#",
    email: "vikram.singh@covantatech.com"
  },
  {
    name: "Dr. Anjali Desai",
    position: "Research & Development Lead",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
    bio: "PhD in Chemical Engineering, pioneering innovative solutions in waste management.",
    expertise: ["Material Science", "Process Innovation", "Patents"],
    linkedin: "#",
    email: "anjali.desai@covantatech.com"
  }
];

export default function Team() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-width text-center">
          <Badge className="mb-4" variant="secondary">Our People</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Meet Our <span className="text-gradient">Expert Team</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Dedicated professionals committed to delivering innovative environmental solutions 
            and driving sustainable transformation across industries.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden hover-lift group">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-4">{member.position}</p>
                  <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.expertise.map((skill, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
                      <Mail className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="section-padding bg-muted/30">
        <div className="container-width text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Growing Team</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for 
            environmental sustainability and technological innovation.
          </p>
          <Button size="lg" className="hero-button">
            View Open Positions
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}