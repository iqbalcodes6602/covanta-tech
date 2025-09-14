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
  Download,
  ShoppingCart,
  Filter,
  Zap,
  Gauge,
  Wrench
} from 'lucide-react';
import productsImage from '@/assets/products-showcase.jpg';
import { Link } from 'react-router-dom';

const stpProducts = [
  {
    name: 'Compact STP 1-5 KLD',
    description: 'Space-efficient sewage treatment for small residential complexes and commercial buildings.',
    capacity: '1-5 KLD',
    technology: 'MBBR/SBR',
    features: ['Minimal Space Requirement', 'Low Power Consumption', 'Easy Installation', 'Automated Operation'],
    applications: ['Small Apartments', 'Office Buildings', 'Schools', 'Clinics'],
    price: 'Starting ₹2.5 Lakhs'
  },
  {
    name: 'Modular STP 5-25 KLD',
    description: 'Scalable treatment solution for medium-sized residential and commercial establishments.',
    capacity: '5-25 KLD',
    technology: 'Extended Aeration/MBBR',
    features: ['Modular Design', 'High Efficiency', 'Remote Monitoring', 'Low Maintenance'],
    applications: ['Housing Societies', 'Hotels', 'Hospitals', 'Malls'],
    price: 'Starting ₹8 Lakhs'
  },
  {
    name: 'Industrial STP 25-100 KLD',
    description: 'Heavy-duty treatment systems for large-scale residential and industrial applications.',
    capacity: '25-100 KLD',
    technology: 'ASP/MBR',
    features: ['High Capacity', 'Advanced Control', 'Zero Discharge Option', 'Compliance Assured'],
    applications: ['Large Townships', 'Industrial Complexes', 'IT Parks', 'Universities'],
    price: 'Starting ₹25 Lakhs'
  }
];

const etpProducts = [
  {
    name: 'Chemical ETP',
    description: 'Specialized treatment for chemical industry effluents with advanced oxidation processes.',
    capacity: '5-50 KLD',
    technology: 'Chemical + Biological',
    features: ['COD/BOD Reduction', 'Heavy Metal Removal', 'pH Neutralization', 'Sludge Treatment'],
    applications: ['Chemical Plants', 'Pharmaceutical', 'Dye Industries', 'Textile Mills'],
    price: 'Starting ₹15 Lakhs'
  },
  {
    name: 'Food Processing ETP',
    description: 'Tailored solutions for food and beverage industry wastewater treatment.',
    capacity: '10-100 KLD',
    technology: 'Biological + Filtration',
    features: ['Grease Removal', 'Organic Load Treatment', 'Nutrient Removal', 'Water Recovery'],
    applications: ['Food Processing', 'Dairy Plants', 'Beverage Units', 'Meat Processing'],
    price: 'Starting ₹12 Lakhs'
  },
  {
    name: 'Zero Liquid Discharge',
    description: 'Complete water recovery system with zero liquid discharge capability.',
    capacity: '1-20 KLD',
    technology: 'Multi-stage Treatment',
    features: ['100% Water Recovery', 'Solid Waste Minimization', 'Energy Efficient', 'Automated Control'],
    applications: ['Textile Industries', 'Power Plants', 'Chemical Units', 'Mining Operations'],
    price: 'Starting ₹50 Lakhs'
  }
];

const roProducts = [
  {
    name: 'Domestic RO 500-1000 LPH',
    description: 'High-quality drinking water systems for residential and small commercial use.',
    capacity: '500-1000 LPH',
    technology: 'Multi-stage RO',
    features: ['TDS Controller', 'Auto Flush', 'UV Sterilization', 'Mineralization'],
    applications: ['Homes', 'Offices', 'Restaurants', 'Clinics'],
    price: 'Starting ₹45,000'
  },
  {
    name: 'Commercial RO 2000-5000 LPH',
    description: 'Robust water purification systems for commercial and institutional applications.',
    capacity: '2000-5000 LPH',
    technology: 'Industrial RO',
    features: ['High Recovery Rate', 'CIP System', 'Remote Monitoring', 'Energy Recovery'],
    applications: ['Hotels', 'Hospitals', 'Schools', 'Industries'],
    price: 'Starting ₹1.5 Lakhs'
  },
  {
    name: 'Industrial RO 5000+ LPH',
    description: 'Large-scale water treatment systems for industrial process water requirements.',
    capacity: '5000+ LPH',
    technology: 'Multi-pass RO',
    features: ['Ultra-pure Water', 'Continuous Operation', 'Advanced Controls', 'Waste Minimization'],
    applications: ['Pharmaceuticals', 'Electronics', 'Power Plants', 'Boiler Feed'],
    price: 'Starting ₹8 Lakhs'
  }
];

const accessoryProducts = [
  {
    name: 'Filtration Media',
    items: ['Sand & Gravel', 'Activated Carbon', 'Anthracite', 'Ion Exchange Resins'],
    applications: ['Water Treatment', 'Wastewater Treatment', 'Swimming Pools', 'Industrial Processes'],
    price: 'As per requirement'
  },
  {
    name: 'Pumps & Motors',
    items: ['Centrifugal Pumps', 'Submersible Pumps', 'Dosing Pumps', 'Blowers & Compressors'],
    applications: ['Water Transfer', 'Chemical Dosing', 'Aeration Systems', 'Pressure Boosting'],
    price: 'As per specification'
  },
  {
    name: 'Control Systems',
    items: ['PLC Panels', 'SCADA Systems', 'Flow Meters', 'Level Sensors'],
    applications: ['Process Automation', 'Remote Monitoring', 'Data Logging', 'Alarm Systems'],
    price: 'Custom designed'
  },
  {
    name: 'Spares & Consumables',
    items: ['RO Membranes', 'UV Lamps', 'Filter Cartridges', 'Chemicals'],
    applications: ['Maintenance', 'Replacement', 'Consumables', 'Upgrades'],
    price: 'Competitive rates'
  }
];

const Products = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-16">
        <div className="absolute inset-0">
          <img
            src={productsImage}
            alt="Water Treatment Products"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/80" />
        </div>
        
        <div className="relative z-10 container-width section-padding">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Badge variant="outline" className="mb-4 border-white text-white">
              Our Products
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Premium <span className="text-gradient-animated">Water Treatment</span> Equipment
            </h1>
            <p className="text-xl mb-8 text-white/90 max-w-3xl mx-auto">
              Comprehensive range of water and wastewater treatment products designed for 
              reliability, efficiency, and long-term performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="hero-button">
                View Product Catalog
                <Download className="ml-2 w-4 h-4" />
              </Button>
              <Link
                to="/get-quote"
              >
                <Button variant="outline" className="bg-white/10 border-primary text-primary hover:bg-primary">
                  Get Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Categories</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive range of water and wastewater treatment solutions, 
              from compact residential units to large-scale industrial systems.
            </p>
          </div>

          <Tabs defaultValue="stp" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-12">
              <TabsTrigger value="stp" className="flex items-center space-x-2">
                <Recycle className="w-4 h-4" />
                <span>STP Systems</span>
              </TabsTrigger>
              <TabsTrigger value="etp" className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>ETP Systems</span>
              </TabsTrigger>
              <TabsTrigger value="ro" className="flex items-center space-x-2">
                <Droplets className="w-4 h-4" />
                <span>RO Plants</span>
              </TabsTrigger>
              <TabsTrigger value="accessories" className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Accessories</span>
              </TabsTrigger>
            </TabsList>

            {/* STP Products */}
            <TabsContent value="stp" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {stpProducts.map((product, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                          <Recycle className="w-6 h-6 text-primary" />
                        </div>
                        <Badge variant="outline" className="text-primary border-primary">
                          {product.capacity}
                        </Badge>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{product.description}</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Technology:</span>
                          <span className="font-medium">{product.technology}</span>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Key Features:</h4>
                          <div className="grid grid-cols-1 gap-1">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                                <span className="text-xs text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Applications:</h4>
                          <div className="flex flex-wrap gap-1">
                            {product.applications.map((app, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {app}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="pt-3 border-t border-border">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-bold text-primary">{product.price}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              Get Quote
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Download className="w-3 h-3 mr-1" />
                              Brochure
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* ETP Products */}
            <TabsContent value="etp" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {etpProducts.map((product, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                          <Shield className="w-6 h-6 text-accent" />
                        </div>
                        <Badge variant="outline" className="text-accent border-accent">
                          {product.capacity}
                        </Badge>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{product.description}</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Technology:</span>
                          <span className="font-medium">{product.technology}</span>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Key Features:</h4>
                          <div className="grid grid-cols-1 gap-1">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                                <span className="text-xs text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Applications:</h4>
                          <div className="flex flex-wrap gap-1">
                            {product.applications.map((app, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {app}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="pt-3 border-t border-border">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-bold text-accent">{product.price}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              Get Quote
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Download className="w-3 h-3 mr-1" />
                              Brochure
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* RO Products */}
            <TabsContent value="ro" className="space-y-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {roProducts.map((product, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center">
                          <Droplets className="w-6 h-6 text-white" />
                        </div>
                        <Badge variant="outline" className="text-primary border-primary">
                          {product.capacity}
                        </Badge>
                      </div>
                      
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{product.description}</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Technology:</span>
                          <span className="font-medium">{product.technology}</span>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Key Features:</h4>
                          <div className="grid grid-cols-1 gap-1">
                            {product.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center space-x-2">
                                <CheckCircle className="w-3 h-3 text-accent flex-shrink-0" />
                                <span className="text-xs text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Applications:</h4>
                          <div className="flex flex-wrap gap-1">
                            {product.applications.map((app, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {app}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="pt-3 border-t border-border">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-bold gradient-text">{product.price}</span>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              Get Quote
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Download className="w-3 h-3 mr-1" />
                              Brochure
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Accessories */}
            <TabsContent value="accessories" className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {accessoryProducts.map((category, index) => (
                  <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                    <CardContent className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
                        <Settings className="w-8 h-8 text-white" />
                      </div>
                      
                      <h3 className="text-lg font-semibold">{category.name}</h3>
                      
                      <div className="space-y-2">
                        {category.items.map((item, idx) => (
                          <div key={idx} className="text-sm text-muted-foreground">{item}</div>
                        ))}
                      </div>
                      
                      <div>
                        <h4 className="font-medium mb-2 text-sm">Applications:</h4>
                        <div className="flex flex-wrap gap-1">
                          {category.applications.map((app, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="pt-3 border-t border-border">
                        <div className="text-sm font-medium text-primary mb-3">{category.price}</div>
                        <Button size="sm" className="w-full">
                          Get Quote
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Product Features */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Our Products?</h2>
            <p className="text-lg text-muted-foreground">
              Built with premium materials and advanced technology for superior performance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                  <Gauge className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">High Efficiency</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced technology ensuring maximum treatment efficiency and optimal performance.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto">
                  <Wrench className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold">Easy Maintenance</h3>
                <p className="text-sm text-muted-foreground">
                  User-friendly design with minimal maintenance requirements and easy servicing.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">Energy Efficient</h3>
                <p className="text-sm text-muted-foreground">
                  Low power consumption with intelligent controls for reduced operational costs.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold">Quality Assured</h3>
                <p className="text-sm text-muted-foreground">
                  ISO certified manufacturing with comprehensive quality testing and warranties.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-width">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">Need Custom Solutions?</h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
              Our engineering team can design and manufacture custom products 
              tailored to your specific requirements and site conditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/get-quote"
              >
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Request Custom Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">
                Download Catalog
                <Download className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;