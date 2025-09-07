import { useState, useEffect, useRef } from 'react';
import { CheckCircle, Award, Users, Globe, Leaf, Target, Cog, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { ParallaxSection } from '@/components/ParallaxSection';
import { MagneticButton } from '@/components/MagneticButton';
import wasteManagementImage from '@/assets/waste-management.jpg';

const features = [
  {
    icon: Award,
    title: 'Industry Leadership',
    description: 'Over 15 years of pioneering innovations in clean technology and environmental solutions.'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Highly skilled engineers and specialists dedicated to delivering exceptional results.'
  },
  {
    icon: Globe,
    title: 'Global Standards',
    description: 'ISO certified processes ensuring world-class quality and compliance in every project.'
  },
  {
    icon: Leaf,
    title: 'Sustainable Solutions',
    description: 'Environmentally responsible technologies that reduce carbon footprint and promote sustainability.'
  }
];

const stats = [
  { value: 500, suffix: '+', label: 'Projects Completed', icon: CheckCircle },
  { value: 200, suffix: '+', label: 'Happy Clients', icon: Users },
  { value: 15, suffix: '+', label: 'Years Experience', icon: Award },
  { value: 99, suffix: '%', label: 'Client Satisfaction', icon: Target }
];

export function AboutSection() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-muted/30 overflow-hidden">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <AnimatedSection direction="left" className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                About Covanta Technology
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold mt-4 mb-6">
                Pioneering Clean Technology for a{' '}
                <span className="text-gradient-animated">Sustainable Future</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with a vision to revolutionize industrial cleanliness and environmental 
                sustainability, Covanta Technology has emerged as a trusted leader in clean room 
                solutions, waste management, and water treatment technologies.
              </p>
            </motion.div>

            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-muted-foreground">
                Our comprehensive approach combines cutting-edge technology with deep industry 
                expertise to deliver solutions that not only meet current requirements but 
                anticipate future challenges. We're committed to creating cleaner, safer, 
                and more efficient environments for industries worldwide.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div 
                      key={index}
                      className="relative"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="flex items-start space-x-3 p-4 rounded-lg bg-white/50 backdrop-blur-sm hover:bg-white transition-all cursor-pointer group">
                        <motion.div 
                          className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors"
                          animate={hoveredFeature === index ? { rotate: 360 } : { rotate: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-5 h-5 text-primary group-hover:text-white" />
                        </motion.div>
                        <div>
                          <h4 className="font-semibold text-sm mb-1">{feature.title}</h4>
                          <p className="text-xs text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      {hoveredFeature === index && (
                        <motion.div 
                          className="absolute inset-0 rounded-lg pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{
                            background: 'radial-gradient(circle at center, hsl(var(--primary) / 0.1) 0%, transparent 70%)',
                          }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <MagneticButton>
                <Button className="hero-button group">
                  Learn More About Us
                  <motion.span
                    className="ml-2"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white group">
                  Download Company Brochure
                </Button>
              </MagneticButton>
            </motion.div>
          </AnimatedSection>

          {/* Image and Stats Side */}
          <AnimatedSection direction="right" delay={0.2}>
            <ParallaxSection offset={30}>
              <div className="relative">
                <motion.div 
                  className="relative rounded-2xl overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={wasteManagementImage}
                    alt="Covanta Technology Facility"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Floating Stats Cards */}
                  <div className="absolute -bottom-6 -left-6 right-6">
                    <div className="grid grid-cols-2 gap-4">
                      {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                          <motion.div 
                            key={index}
                            className="glass-effect bg-white/90 backdrop-blur-lg rounded-xl p-4 text-center hover-lift"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            whileHover={{ 
                              scale: 1.05,
                              boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
                            }}
                          >
                            <motion.div 
                              className="flex justify-center mb-2"
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                            >
                              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Icon className="w-4 h-4 text-primary" />
                              </div>
                            </motion.div>
                            <div className="text-2xl font-bold text-primary mb-1">
                              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="text-xs text-muted-foreground">{stat.label}</div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center glass-effect"
                  animate={{ 
                    y: [0, -20, 0],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ 
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Cog className="w-8 h-8 text-accent/70" />
                </motion.div>
                
                <motion.div 
                  className="absolute top-1/3 -left-8 w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center glass-effect"
                  animate={{ 
                    x: [0, 10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <ShieldCheck className="w-6 h-6 text-primary/70" />
                </motion.div>
              </div>
            </ParallaxSection>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}