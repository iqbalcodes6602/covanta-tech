import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle, Users, Award, Zap, Droplets, Recycle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { MagneticButton } from '@/components/MagneticButton';
import heroImage from '@/assets/hero-cleanroom.jpg';

const stats = [
  { icon: CheckCircle, value: 500, suffix: '+', label: 'Projects Delivered' },
  { icon: Users, value: 200, suffix: '+', label: 'Satisfied Clients' },
  { icon: Award, value: 15, suffix: '+', label: 'Years of Excellence' },
  { icon: Zap, value: 24, suffix: '/7', label: 'Support Available' }
];

export function Hero() {
  const [currentStatIndex, setCurrentStatIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStatIndex((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Covanta Technology Clean Room Facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/100 via-primary/80 to-accent/100" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Animated Floating Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full flex items-center justify-center glass-effect"
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 360],
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Droplets className="w-8 h-8 text-white/70" />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-32 right-16 w-32 h-32 bg-accent/20 rounded-full flex items-center justify-center glass-effect"
        animate={{ 
          y: [0, 30, 0],
          x: [0, -20, 0],
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Recycle className="w-12 h-12 text-white/80" />
      </motion.div>
      
      <motion.div 
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-white/5 rounded-full flex items-center justify-center"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Sparkles className="w-6 h-6 text-white/60" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 container-width section-padding">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Headline */}
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Empowering{' '}
            <span className="relative inline-block">
              <span className="text-gradient-animated">
                Cleanliness
              </span>
              <motion.div 
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent to-white rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Innovative Waste & Water Treatment Solutions
          </motion.p>

          {/* Description */}
          <motion.p 
            className="text-lg md:text-xl mb-12 text-white/90 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Leading the industry with cutting-edge clean room technology, sustainable waste management, 
            and advanced water treatment solutions for a cleaner tomorrow.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <MagneticButton>
              <Link to="/contact">
                <Button size="lg" className="hero-button text-lg px-8 py-4 group">
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2" />
                </Button>
              </Link>
            </MagneticButton>
            
            <MagneticButton>
              <Button
                size="lg"
                variant="outline"
                className="glass-effect border-white/30 text-white hover:bg-white/20 text-lg px-8 py-4 group"
              >
                <Play className="mr-2 w-5 h-5 transition-transform group-hover:scale-125" />
                Watch Our Story
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Animated Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className={`text-center transition-all duration-500 glass-effect rounded-lg p-4 ${
                    currentStatIndex === index 
                      ? 'scale-110' 
                      : 'scale-100'
                  }`}
                  whileHover={{ scale: 1.1, rotateY: 10 }}
                >
                  <motion.div 
                    className="flex justify-center mb-2"
                    animate={{ 
                      rotate: currentStatIndex === index ? 360 : 0 
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-8 h-8 text-accent" />
                  </motion.div>
                  <div className="text-2xl md:text-3xl font-bold mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm md:text-base text-white/80">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div 
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}