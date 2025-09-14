import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { EMAIl_KEY } from '@/App';

const contactInfo = [
  { icon: MapPin, title: "Head Office", details: ["Tech Park, Whitefield", "Bangalore, Karnataka 560066", "India"] },
  { icon: Phone, title: "Phone", details: ["+91 80 1234 5678", "+91 80 8765 4321"] },
  { icon: Mail, title: "Email", details: ["info@covanta.in", "sales@covanta.in", "support@covanta.in"] },
  { icon: Clock, title: "Business Hours", details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 2:00 PM", "Sunday: Closed"] }
];

const Contact = () => {
  const [result, setResult] = React.useState('');
  const [selectedService, setSelectedService] = React.useState('');

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult('Sending...');

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    formData.append("access_key", EMAIl_KEY);

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message sent successfully!");
      form.reset();
      setSelectedService('');
    } else {
      console.error("Error:", data);
      setResult("❌ Failed to send. Please try again.");
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-20 lg:pt-24 section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-width text-center max-w-3xl mx-auto animate-fade-in">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Ready to discuss your environmental technology needs? Our experts are here to help you find the perfect solution.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-slide-up">
            <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
            <Card className="interactive-card">
              <CardHeader>
                <CardTitle>Contact Form</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={onSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" name="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" name="lastName" placeholder="Doe" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="john@company.com" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" placeholder="Your Company Name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Interest</Label>
                    <Select
                      value={selectedService}
                      onValueChange={(val) => {
                        setSelectedService(val);
                      }}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Clean Room Solutions">Clean Room Solutions</SelectItem>
                        <SelectItem value="Water Treatment">Water Treatment</SelectItem>
                        <SelectItem value="Waste Management">Waste Management</SelectItem>
                        <SelectItem value="General Consultation">General Consultation</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {/* Hidden input to send selected value to Web3Forms */}
                    <input type="hidden" name="service" value={selectedService} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" name="message" placeholder="Tell us about your project requirements..." className="min-h-[120px]" required />
                  </div>

                  <Button type="submit" className="w-full hero-button">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>

                  <p className="mt-4 text-sm text-muted-foreground">{result}</p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div className="animate-slide-up">
            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="interactive-card">
                  <CardContent className="flex items-start space-x-4 p-6">
                    <info.icon className="w-6 h-6 text-primary mt-1 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, i) => (
                          <p key={i} className="text-muted-foreground">{detail}</p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Offices */}
      <section className="section-padding bg-muted/30">
        <div className="container-width">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Visit Our Office</h2>
            <p className="text-xl text-muted-foreground">Here's where you can find us.</p>
          </div>
        </div>
        <iframe
          width="100%"
          height="500px"
          frameBorder="0"
          title="map"
          marginHeight="0"
          marginWidth="0"
          scrolling="no"
          src="https://maps.google.com/maps?width=100%&amp;height=600&amp;hl=en&amp;q=Eldeco%20Kusum%20Plaza%2C%20Nishatganj%2C%20Lucknow%2C%20UP%20226007&amp;ie=UTF8&amp;t=&amp;z=14&amp;iwloc=B&amp;output=embed">
        </iframe>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;