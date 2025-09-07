import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Droplets, 
  Recycle, 
  Shield, 
  Settings, 
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { MagneticButton } from '@/components/MagneticButton';

const services = [
  {
    id: 'cleanroom',
    icon: Shield,
    title: 'Clean Room Solutions',
    description: 'State-of-the-art clean room design, construction, and maintenance for pharmaceutical, biotechnology, and electronics industries.',
    features: [
      'ISO 14644 Compliant Design',
      'HEPA/ULPA Filtration Systems',
      'Contamination Control',
      'Temperature & Humidity Control',
      'Pressure Monitoring Systems'
    ],
    benefits: [
      'Improved Product Quality',
      'Regulatory Compliance',
      'Reduced Contamination Risk',
      'Enhanced Productivity'
    ],
    link: '/products/cleanroom',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'water',
    icon: Droplets,
    title: 'Water Treatment Systems',
    description: 'Advanced water purification and treatment solutions for industrial, commercial, and municipal applications.',
    features: [
      'Reverse Osmosis Systems',
      'UV Disinfection',
      'Chemical Treatment',
      'Filtration Technologies',
      'Water Quality Monitoring'
    ],
    benefits: [
      'Superior Water Quality',
      'Cost-Effective Solutions',
      'Environmental Protection',
      'Reliable Performance'
    ],
    link: '/products/water-treatment',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 'waste',
    icon: Recycle,
    title: 'Waste Management',
    description: 'Comprehensive waste treatment and management solutions focusing on sustainability and environmental responsibility.',
    features: [
      'Waste Segregation Systems',
      'Treatment Technologies',
      'Recycling Solutions',
      'Hazardous Waste Handling',
      'Waste-to-Energy Systems'
    ],
    benefits: [
      'Reduced Environmental Impact',
      'Cost Savings',
      'Regulatory Compliance',
      'Sustainable Operations'
    ],
    link: '/products/waste-management',
    color: 'from-green-500 to-emerald-600'
  }
];

export function ServicesSection() {
  const [activeService, setActiveService] = useState('cleanroom');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const activeServiceData = services.find(service => service.id === activeService)!;

  return (
    <section className="section-padding overflow-hidden">
      <div className="container-width">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <motion.span 
            className="text-accent font-semibold text-sm uppercase tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            Our Services
          </motion.span>
          <motion.h2 
            className="text-3xl lg:text-4xl font-bold mt-4 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Comprehensive Solutions for{' '}
            <span className="text-gradient-animated">Every Industry</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            From clean room technology to sustainable waste management, we provide 
            integrated solutions that drive efficiency, compliance, and environmental responsibility.
          </motion.p>
        </AnimatedSection>

        {/* Service Tabs */}
        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          {/* Tab Navigation */}
          <AnimatedSection direction="left" className="lg:w-1/4 space-y-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeService === service.id;
              return (
                <motion.button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                    isActive 
                      ? 'bg-primary text-white shadow-lg glow-primary' 
                      : 'bg-white hover:bg-muted/50 text-foreground'
                  }`}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.div 
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isActive ? 'bg-white/20' : 'bg-primary/10'
                      }`}
                      animate={isActive ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-primary'}`} />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold">{service.title}</h3>
                      <p className={`text-sm mt-1 ${
                        isActive ? 'text-white/80' : 'text-muted-foreground'
                      }`}>
                        {service.description.substring(0, 50)}...
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatedSection>

          {/* Tab Content */}
          <AnimatedSection direction="right" delay={0.2} className="lg:w-3/4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover-lift"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <motion.div 
                        className={`w-12 h-12 bg-gradient-to-r ${activeServiceData.color} rounded-xl flex items-center justify-center`}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        <activeServiceData.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold">{activeServiceData.title}</h3>
                    </div>
                    <p className="text-muted-foreground mb-6">{activeServiceData.description}</p>
                  </div>
                  <div className="flex items-center space-x-1 text-accent">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Features */}
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center">
                      <Settings className="w-5 h-5 mr-2 text-primary" />
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {activeServiceData.features.map((feature, index) => (
                        <motion.li 
                          key={index} 
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ x: 5 }}
                        >
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-primary" />
                      Benefits
                    </h4>
                    <ul className="space-y-2">
                      {activeServiceData.benefits.map((benefit, index) => (
                        <motion.li 
                          key={index} 
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ x: 5 }}
                        >
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className="text-sm">{benefit}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <MagneticButton>
                      <Link to={activeServiceData.link}>
                        <Button className="hero-button group">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                        </Button>
                      </Link>
                    </MagneticButton>
                    <MagneticButton>
                      <Link to="/contact">
                        <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                          Get Quote
                        </Button>
                      </Link>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </AnimatedSection>
        </div>

        {/* Service Cards Grid */}
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card 
                  className={`cursor-pointer border-0 transition-all duration-300 hover-lift hover-glow ${
                    hoveredCard === service.id ? 'glow-primary' : ''
                  }`}
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <CardContent className="p-6">
                    <motion.div 
                      className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-4`}
                      animate={hoveredCard === service.id ? { rotate: 360, scale: 1.1 } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Link 
                      to={service.link}
                      className="inline-flex items-center text-primary hover:text-primary-hover font-medium transition-colors group"
                    >
                      Explore Service
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}